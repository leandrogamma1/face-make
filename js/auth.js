// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Limpa o cache do perfil no sessionStorage
 */
function clearProfileCache() {
  try {
    sessionStorage.removeItem("bolt_profile_cache");
  } catch (e) {
    console.warn("Falha ao acessar sessionStorage:", e);
  }
}

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  clearProfileCache();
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
  clearProfileCache();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Logout
 */
export async function signOut() {
  clearProfileCache();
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
 * PERFORMANCE OPTIMIZATION:
 * 1. Cache no sessionStorage para evitar múltiplas chamadas ao banco na mesma sessão.
 * 2. Suporte a passagem de 'session' externa para evitar chamadas redundantes a getSession().
 */
export async function getMyProfile({ retries = 6, delayMs = 250, session = null } = {}) {
  const currentSession = session || await getSession();
  if (!currentSession) return null;

  const cacheKey = "bolt_profile_cache";

  // Tenta recuperar do cache primeiro
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o perfil no cache pertence ao usuário atual
      if (profile.user_id === currentSession.user.id) {
        return profile;
      }
    }
  } catch (e) {
    console.warn("Falha ao ler cache do perfil:", e);
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", currentSession.user.id)
      .maybeSingle();

    if (!error && data) {
      // Salva no cache antes de retornar
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(data));
      } catch (e) {
        console.warn("Falha ao salvar cache do perfil:", e);
      }
      return data;
    }

    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}