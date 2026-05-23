// js/auth.js
import { supabase } from "./supabase.js";

const PROFILE_CACHE_KEY = "sb-profile-cache";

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
    // Invalida cache para garantir que o próximo getMyProfile busque dados frescos
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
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
    // Limpa cache de perfil anterior ou resquícios
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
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
    sessionStorage.removeItem(PROFILE_CACHE_KEY);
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
 * Busca o profile do usuário logado.
 * [OTIMIZAÇÃO ⚡] Utiliza sessionStorage para evitar requisições repetidas ao banco
 * a cada navegação de página (reduz ~1 RTT / 100-300ms por carregamento).
 * (com "retry" para evitar falha intermitente logo após signup)
 */
export async function getMyProfile({ retries = 6, delayMs = 250 } = {}) {
  const session = await getSession();
  if (!session) return null;

  // 1. Tenta recuperar do cache local
  try {
    const cached = sessionStorage.getItem(PROFILE_CACHE_KEY);
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o perfil no cache pertence ao usuário logado
      if (profile && profile.user_id === session.user.id) {
        return profile;
      }
    }
  } catch (e) {
    console.warn("Falha ao ler cache de perfil:", e);
  }

  // 2. Busca no banco com retries se necessário
  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (!error && data) {
      // Salva no cache antes de retornar
      try {
        sessionStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        // Ignora erros de storage (ex: quota cheia ou modo privado)
        console.warn("Falha ao salvar cache de perfil:", e);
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