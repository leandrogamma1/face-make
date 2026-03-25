// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Chave utilizada para cachear o perfil no sessionStorage.
 * Reduz a latência em ~1 RTT por carregamento de página protegida.
 */
export const PROFILE_CACHE_KEY = "sb-profile-cache";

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
  // [BOLT] Limpa o cache local antes do logout para evitar estado inconsistente
  sessionStorage.removeItem(PROFILE_CACHE_KEY);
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

/**
 * Busca o profile do usuário logado
 * (com "retry" para evitar falha intermitente logo após signup)
 *
 * [BOLT OPTIMIZATION] Implementa cache em sessionStorage para evitar
 * chamadas repetitivas ao banco em cada navegação de página.
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  // [BOLT] Tenta recuperar do cache primeiro
  const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
  if (cached) {
    try {
      const profile = JSON.parse(cached);
      // Valida se o perfil cacheado pertence ao usuário atual
      if (profile && profile.user_id === session.user.id) {
        return profile;
      }
    } catch (e) {
      console.warn("Erro ao ler cache de perfil:", e);
      sessionStorage.removeItem(PROFILE_CACHE_KEY);
    }
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // [BOLT] Salva no cache após busca bem-sucedida
      try {
        sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        // Ignora erros de quota do sessionStorage
        console.warn("Não foi possível salvar perfil no cache:", e);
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
