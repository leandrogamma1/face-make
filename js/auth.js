// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nome } } // cai em auth.users.raw_user_meta_data -> trigger cria profile
  });
  if (error) throw error;
  return data;
}

/**
 * Login com email/senha
 */
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Logout
 */
export async function signOut() {
  // [OTIMIZAÇÃO] Limpa o cache do perfil antes do logout para garantir limpeza de estado local
  try {
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
  } catch (e) {
    console.warn("Erro ao limpar cache do perfil:", e);
  }

  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Sessão atual (ou null)
 */
export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session ?? null;
}

/**
 * Recuperação de senha (envia email)
 * OBS: você já liberou Redirect URLs no Supabase para localhost.
 */
export async function requestPasswordReset(email, redirectTo) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: redirectTo || window.location.origin
  });
  if (error) throw error;
}

/**
 * Atualiza a senha após abrir o link do email
 */
export async function updatePassword(newPassword) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

export const PROFILE_CACHE_KEY = "sb-profile-cache";

/**
 * Busca o profile do usuário logado
 * (com cache em sessionStorage e "retry" para evitar falha intermitente logo após signup)
 *
 * [OTIMIZAÇÃO BOLT]
 * Reduz latência de rede (~1 RTT por carregamento de página) ao buscar do sessionStorage.
 * Valida o user_id para garantir consistência entre sessões.
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  const userId = session.user.id;

  // 1. Tenta recuperar do cache
  try {
    const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o perfil cacheado pertence ao usuário atual
      if (profile && profile.user_id === userId) {
        return profile;
      }
    }
  } catch (e) {
    console.warn("Erro ao ler cache do perfil:", e);
  }

  // 2. Se não estiver no cache, busca do banco com retry
  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", userId)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // Salva no cache para futuras chamadas nesta sessão
      try {
        sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        console.warn("Erro ao salvar cache do perfil:", e);
      }
      return data;
    }

    // se deu erro de RLS/permissão, não adianta retry
    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      // alguns erros vêm sem "0 rows"; então só retry se for "não encontrou"
      // se for outro erro, explodimos
      // (mantém debug saudável)
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  // Se não encontrou profile após retries, é melhor informar claramente
  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}