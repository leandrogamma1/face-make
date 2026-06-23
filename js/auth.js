// js/auth.js
import { supabase } from "./supabase.js";

/**
 * Cria conta (role default = 'cliente' via trigger no banco)
 */
export async function signUp(email, password, nome) {
  // Bolt: Invalida cache antes de novo cadastro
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
  // Bolt: Invalida cache antes de novo login
  try { sessionStorage.removeItem("bolt_profile_cache"); } catch (e) {}

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Logout
 */
export async function signOut() {
  // Bolt: Invalida cache no logout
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
 * Bolt: Adicionado cache em sessionStorage para reduzir requests redundantes (save 1 RTT).
 */
export async function getMyProfile({ retries = 6, delayMs = 250, existingSession = null } = {}) {
  const session = existingSession || await getSession();
  if (!session) return null;

  // Bolt: Tenta recuperar do cache para evitar request ao Supabase
  const CACHE_KEY = "bolt_profile_cache";
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const profile = JSON.parse(cached);
      // Valida se o cache é do mesmo usuário (segurança contra troca de sessão sem reload)
      if (profile.user_id === session.user.id) {
        return profile;
      }
    }
  } catch (e) {
    // Silencioso: se o storage falhar (ex: modo privado), seguimos com o request normal
  }

  for (let i = 0; i < retries; i++) {
    const { data, error } = await supabase
      .from("profiles")
      .select("user_id, role, nome, telefone")
      .eq("user_id", session.user.id)
      .maybeSingle();

    // maybeSingle() não estoura se não achar
    if (!error && data) {
      // Bolt: Salva no cache antes de retornar
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch (e) {
        // Ignora erros de quota cheia ou segurança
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