// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  // Limpa cache de perfil anterior se existir
  try { sessionStorage.removeItem("bolt_profile_cache"); } catch (e) {}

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
  // Limpa cache de perfil anterior se existir
  try { sessionStorage.removeItem("bolt_profile_cache"); } catch (e) {}

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Logout
 */
export async function signOut() {
  // Limpa cache de perfil
  try { sessionStorage.removeItem("bolt_profile_cache"); } catch (e) {}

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
 * [PERFORMANCE] Bolt ⚡: Cache em sessionStorage reduz requisições em navegações (MPA).
 */
export async function getMyProfile({ retries = 6, delayMs = 250, session = null } = {}) {
  if (!session) {
    session = await getSession();
  }
  if (!session) return null;

  // 1. Tenta recuperar do cache para evitar RTT desnecessário
  try {
    const cached = sessionStorage.getItem("bolt_profile_cache");
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o perfil cacheado pertence ao usuário atual
      if (profile && profile.user_id === session.user.id) {
        return profile;
      }
    }
  } catch (e) {
    // sessionStorage falhou ou dados corrompidos; ignora cache e segue
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (!error && data) {
      // 2. Salva no cache para próximas chamadas nesta sessão
      try {
        sessionStorage.setItem("bolt_profile_cache", JSON.stringify(data));
      } catch (e) {}
      return data;
    }

    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}