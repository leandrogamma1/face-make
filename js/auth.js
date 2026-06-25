// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  // Clear profile cache on sign up to prevent stale data
  try { sessionStorage.removeItem('bolt_profile_cache'); } catch (e) {}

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
  // Clear profile cache on sign in to prevent stale data
  try { sessionStorage.removeItem('bolt_profile_cache'); } catch (e) {}

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Logout
 */
export async function signOut() {
  // Clear profile cache on sign out
  try { sessionStorage.removeItem('bolt_profile_cache'); } catch (e) {}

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
 * ⚡ Optimization: Implements sessionStorage caching and optional session reuse.
 */
export async function getMyProfile({ retries = 6, delayMs = 250, session = null } = {}) {
  // Reuse provided session or fetch current one
  const activeSession = session || await getSession();
  if (!activeSession) return null;

  const CACHE_KEY = 'bolt_profile_cache';

  // Attempt to load from cache first to avoid redundant DB requests
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      // Ensure the cached profile belongs to the current user
      if (parsed && parsed.user_id === activeSession.user.id) {
        return parsed;
      }
    }
  } catch (e) {
    // Silently fail cache read errors
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", activeSession.user.id)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // ⚡ Optimization: Store in cache for subsequent requests
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        // Silently fail cache write errors (e.g. quota exceeded)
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