// js/dashboard.js
import { getSession, getMyProfile, signOut } from "./auth.js";

const titulo = document.getElementById("titulo");
const info = document.getElementById("info");
const cards = document.getElementById("cards");
const msg = document.getElementById("msg");
const btnSair = document.getElementById("btnSair");

function addCard(texto) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cardlink";
  btn.textContent = texto;
  btn.addEventListener("click", () => {
    msg.textContent = `(${texto}) ainda será implementado no próximo módulo.`;
  });
  cards.appendChild(btn);
}

(async () => {
  try {
    const session = await getSession();
    if (!session) {
      window.location.href = "login.html";
      return;
    }

    // [OTIMIZAÇÃO BOLT]
    // Passa a sessão já obtida para evitar que getMyProfile chame getSession() novamente.
    const profile = await getMyProfile({ session });
    if (!profile) {
      msg.textContent = "Não foi possível carregar seu perfil. Tente sair e entrar novamente.";
      return;
    }

    titulo.textContent = `Painel (${profile.role})`;
    info.textContent = `Olá, ${profile.nome ?? "usuário"}!`;
    cards.innerHTML = "";

    if (profile.role === "cliente") {
      addCard("Nova análise");
      addCard("Minha agenda");
      addCard("Meu histórico");
      addCard("Exportar meus dados (ZIP)");
    } else if (profile.role === "maquiadora" || profile.role === "secretaria") {
      addCard("Agenda (calendário)");
      addCard("Clientes");
      addCard("Fichas / Análises");
      addCard("Alertas de alergia");
    } else if (profile.role === "admin") {
      addCard("Configurações do sistema");
      addCard("Usuários");
      addCard("Logs");
    } else {
      msg.textContent = "Role desconhecida. Verifique seu profile no Supabase.";
    }

    btnSair.addEventListener("click", async () => {
      await signOut();
      window.location.href = "login.html";
    });
  } catch (e) {
    msg.textContent = e?.message ?? "Erro ao carregar dashboard.";
  }
})();