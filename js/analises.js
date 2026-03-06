import { supabase } from "./supabase.js"

/*
========================================
SALVAR ANÁLISE NO BANCO
========================================
Responsável por persistir resultado da IA
Tabela: analises
*/

export async function saveAnalise(clienteId, resultado){

/*
========================================
VALIDAÇÃO DE ENTRADA
========================================
*/

if(!clienteId){
throw new Error("clienteId não informado")
}

if(!resultado || typeof resultado !== "object"){
throw new Error("resultado da análise inválido")
}

/*
========================================
NORMALIZAÇÃO DOS DADOS
========================================
*/

const sugestoes = resultado.sugestoes || {}

const payload = {

cliente_id: clienteId,

tipo_pele: resultado.tipo_pele ?? null,
subtom: resultado.subtom ?? null,
formato_rosto: resultado.formato_rosto ?? null,
oleosidade: resultado.oleosidade ?? null,
linhas_expressao: resultado.linhas_expressao ?? null,

nivel_confianca: resultado.nivel_confianca ?? null,

cores_base: sugestoes.cores_base ?? null,
cores_blush: sugestoes.cores_blush ?? null,
cores_batom: sugestoes.cores_batom ?? null,
destaque: sugestoes.destaque ?? null

}

/*
========================================
INSERÇÃO NO BANCO
========================================
*/

const { data, error } = await supabase
.from("analises")
.insert([payload])
.select()
.single()

if(error){

console.error("Erro ao salvar análise:", error)

throw new Error("Falha ao salvar análise no banco")

}

return data

}