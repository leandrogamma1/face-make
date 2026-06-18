// js/auth.js
import { supabase } from "./supabase.js";

const CACHE_KEY = "sb-profile-cache";

/**
 * Limpa cache do profile no sessionStorage
 */
export function clearProfileCache() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(CACHE_KEY);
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
 *
 * PERFORMANCE: Implementa cache em sessionStorage para evitar múltiplas
 * requisições à tabela 'profiles' na mesma sessão.
 */
export async function getMyProfile({ session: providedSession, retries = 6, delayMs = 250 } = {}) {
  const session = providedSession || await getSession();
  if (!session) return null;

  const userId = session.user.id;

  // 1. Tenta recuperar do cache
  if (typeof window !== "undefined") {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const profile = JSON.parse(cached);
        // Valida se o profile no cache pertence ao usuário atual
        if (profile && profile.user_id === userId) {
          return profile;
        }
      }
    } catch (e) {
      console.warn("Erro ao ler cache do profile:", e);
    }
  }

  // 2. Se não houver cache, busca no banco
  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", userId)
      .maybeSingle();

    if (!error && data) {
      // 3. Salva no cache
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (e) {
          console.warn("Erro ao salvar cache do profile:", e);
        }
      }
      return data;
    }

    // se deu erro de RLS/permissão, não adianta retry
    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}