// js/auth.js
import { supabase } from "./supabase.js";

const PROFILE_CACHE_KEY = "sb-profile-cache";

/**
 * Limpa o cache do perfil no sessionStorage
 */
export function clearProfileCache() {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.removeItem(PROFILE_CACHE_KEY);
    } catch (e) {
      console.warn("Erro ao limpar cache do perfil:", e);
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
 * Busca o profile do usuário logado com cache em sessionStorage.
 * Reduz latência eliminando ~1 RTT por carregamento de página (aprox. 50-150ms).
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) {
    clearProfileCache();
    return null;
  }

  // 1. Tentar ler do cache para performance imediata
  if (typeof window !== "undefined") {
    try {
      const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
      if (cached) {
        const profile = JSON.parse(cached);
        // Garante que o perfil no cache pertence ao usuário atual
        if (profile && profile.user_id === session.user.id) {
          return profile;
        }
      }
    } catch (e) {
      console.warn("Erro ao ler cache do perfil:", e);
    }
  }

  // 2. Fallback para busca no banco com retries (necessário após signup)
  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (!error && data) {
      // 3. Salvar no cache para as próximas chamadas
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
        } catch (e) {
          console.warn("Erro ao salvar cache do perfil:", e);
        }
      }
      return data;
    }

    // Se deu erro real (não "0 rows"), explode
    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}