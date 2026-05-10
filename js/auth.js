// js/auth.js
import { supabase } from "./supabase.js";

export const PROFILE_CACHE_KEY = "sb-profile-cache";

/**
 * Limpa o cache do perfil no sessionStorage
 */
export function clearProfileCache() {
  try {
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
  } catch (err) {
    console.warn("Erro ao limpar cache do perfil:", err);
  }
}

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  // Limpa cache antes de tentar novo cadastro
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
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  } finally {
    // Garante invalidação do cache em qualquer tentativa de login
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
    // Garante limpeza do cache no logout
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
 * (com cache no sessionStorage e "retry" para novos cadastros)
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  // 1. Tenta recuperar do cache para evitar RTT desnecessário (~1 RTT)
  try {
    const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o cache pertence ao usuário logado
      if (profile && profile.user_id === session.user.id) {
        return profile;
      }
    }
  } catch (err) {
    console.warn("Falha ao ler cache do perfil:", err);
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // 2. Salva no cache antes de retornar
      try {
        sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
      } catch (err) {
        console.warn("Falha ao salvar cache do perfil:", err);
      }
      return data;
    }

    // se deu erro de RLS/permissão, não adianta retry
    if (error && !String(error.message || "").toLowerCase().includes("0 rows")) {
      // alguns erros vêm sem "0 rows"; então só retry se for "não encontrou"
      // se for outro erro, explodimos
      throw error;
    }

    await new Promise((r) => setTimeout(r, delayMs));
  }

  // Se não encontrou profile após retries, é melhor informar claramente
  throw new Error("Perfil do usuário ainda não foi criado. Tente novamente em alguns segundos.");
}