// js/clientes.js

import { supabase } from "./supabase.js";

/**
 * Lista todos os clientes
 */
export async function listClientes() {

  const { data, error } = await supabase
    .from("clientes")
    .select("id,nome,telefone,email,tem_alergia,alergia_descricao,status,created_at")
    .order("created_at", { ascending: false });

  if (error) throw error;

  // [MELHORIA]
  // garante retorno consistente
  return data ?? [];
}


/**
 * Cria um novo cliente
 */
export async function createCliente(payload) {

  // [BOA PRÁTICA]
  // normaliza payload para evitar campos undefined
  const cleanPayload = {
    nome: payload.nome,
    email: payload.email ?? null,
    telefone: payload.telefone ?? null,
    tem_alergia: payload.tem_alergia ?? false,
    alergia_descricao: payload.alergia_descricao ?? null,
    status: payload.status ?? "ativo"
  };

  const { data, error } = await supabase
    .from("clientes")
    .insert([cleanPayload])
    .select()
    .single();

  if (error) throw error;

  return data;
}


/**
 * Busca cliente por ID
 */
export async function getCliente(id) {

  // [SEGURANÇA]
  // valida id antes de consultar
  if (!id) {
    throw new Error("ID do cliente não informado.");
  }

  const { data, error } = await supabase
    .from("clientes")
    .select("id,nome,telefone,email,tem_alergia,alergia_descricao,status,created_at,updated_at")
    .eq("id", id)
    .maybeSingle(); // [ALTERAÇÃO] evita erro se não encontrar

  if (error) throw error;

  return data;
}


/**
 * Atualiza dados do cliente
 */
export async function updateCliente(id, payload) {

  // [SEGURANÇA]
  if (!id) {
    throw new Error("ID do cliente não informado.");
  }

  // [BOA PRÁTICA]
  // remove campos undefined
  const cleanPayload = {};

  for (const key in payload) {
    if (payload[key] !== undefined) {
      cleanPayload[key] = payload[key];
    }
  }

  const { data, error } = await supabase
    .from("clientes")
    .update(cleanPayload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}