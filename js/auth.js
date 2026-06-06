// js/auth.js
import { supabase } from "./supabase.js";

/**
 * BOLT OPTIMIZATION: Profile Caching
 * Saves ~1 RTT per page load by caching the user profile in sessionStorage.
 */
const CACHE_KEY = "sb-profile-cache";

/**
 * Clears the cached profile from sessionStorage.
 */
export function clearProfileCache() {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch (e) {
      console.warn("Failed to clear profile cache:", e);
    }
  }
}

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nome } } // cai em auth.users.raw_user_meta_data -> trigger cria profile
    });
    if (error) throw error;
    return data;
  } finally {
    clearProfileCache();
  }
}

/**
 * Login com email/senha
 */
export async function signIn(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  } finally {
    clearProfileCache();
  }
}

/**
 * Logout
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } finally {
    clearProfileCache();
  }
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

  // BOLT OPTIMIZATION: Check cache first
  if (typeof window !== "undefined") {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const profile = JSON.parse(cached);
        // Ensure cache belongs to the current user
        if (profile && profile.user_id === session.user.id) {
          return profile;
        }
      }
    } catch (e) {
      console.warn("Failed to read profile cache:", e);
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
      // BOLT OPTIMIZATION: Save to cache
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (e) {
          console.warn("Failed to save profile cache:", e);
        }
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
