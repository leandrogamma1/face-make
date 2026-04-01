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

export const PROFILE_CACHE_KEY = "sb-profile-cache";

/**
 * Logout
 */
export async function signOut() {
  // [BOLT] Clear local cache before sign out to ensure a clean state
  try {
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
  } catch (e) {
    // Ignore storage issues during sign out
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
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  // [BOLT] Attempt to retrieve from cache to avoid unnecessary network RTT (saves ~1 RTT per page load)
  try {
    const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      // Validate that the cached profile belongs to the current user
      if (parsed.user_id === session.user.id) {
        return parsed;
      }
    }
  } catch (e) {
    // Silently ignore storage or parsing failures
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    // maybeSingle() does not throw if nothing is found
    if (!error && data) {
      // [BOLT] Persist profile to cache for subsequent page loads in the same session
      try {
        sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        // Ignore if storage quota is exceeded or storage is blocked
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