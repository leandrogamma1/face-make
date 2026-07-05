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
  // [BOLT] Limpa cache de perfil ao sair
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user?.id) {
      sessionStorage.removeItem(`sb_profile_${session.user.id}`);
    }
  } catch (e) {
    console.warn("Erro ao limpar cache de perfil:", e);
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

/**
 * Busca o profile do usuário logado
 * (com "retry" para evitar falha intermitente logo após signup)
 *
 * [BOLT] Implementado cache em sessionStorage para reduzir RTT e
 * carga no Supabase (economiza ~1 requisição por carregamento de página)
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  const cacheKey = `sb_profile_${session.user.id}`;

  // Tenta recuperar do cache
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    console.warn("Erro ao ler cache de perfil:", e);
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // Salva no cache antes de retornar
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(data));
      } catch (e) {
        console.warn("Erro ao salvar cache de perfil:", e);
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