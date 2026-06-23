// js/guard.js

import { getSession, getMyProfile } from "./auth.js";

/**
 * Garante que o usuário esteja autenticado
 */
export async function requireAuth() {

  const session = await getSession();

  // [BOA PRÁTICA]
  // Verifica se existe sessão antes de continuar
  // Se não houver, redireciona para login
  if (!session) {
    window.location.href = "login.html";
    return null;
  }

  return session;
}

/**
 * Garante autenticação + role permitida
 */
export async function requireRole(allowedRoles) {

  // [CORREÇÃO]
  // Antes o código chamava requireAuth() mas não verificava o retorno.
  // Agora verificamos para evitar executar código sem sessão válida.
  const session = await requireAuth();
  if (!session) return null;

  // Busca o profile do usuário
  // Bolt: Repassa a session para evitar o getSession() interno redundante
  const profile = await getMyProfile({ existingSession: session });

  // [SEGURANÇA]
  // Caso o profile ainda não exista (raro mas possível logo após signup),
  // redirecionamos para login para evitar erros no sistema.
  if (!profile) {
    window.location.href = "login.html";
    return null;
  }

  // [MELHORIA]
  // Verifica se o role do usuário está permitido
  if (!allowedRoles.includes(profile.role)) {

    // Usuário autenticado mas sem permissão
    window.location.href = "dashboard.html";
    return null;
  }

  return profile;
}
