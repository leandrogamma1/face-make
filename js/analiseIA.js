/*
========================================
ANÁLISE FACIAL COM IA
========================================
Responsável por:

1. Enviar imagens para IA
2. Garantir resposta em JSON válido
3. Normalizar estrutura
4. Retornar resultado para aplicação
*/

const API_URL = "/functions/v1/analise-face"
const REQUEST_TIMEOUT = 30000 // 30s


/*
========================================
FUNÇÃO PRINCIPAL
========================================
*/

export async function analisarFace(frontal, esquerda, direita){

if(!frontal || !esquerda || !direita){
throw new Error("As três fotos são obrigatórias")
}

if(typeof frontal !== "string" || typeof esquerda !== "string" || typeof direita !== "string"){
throw new Error("Formato de imagem inválido")
}

const payload = {
frontal,
esquerda,
direita
}


/*
========================================
CONTROLE DE TIMEOUT
========================================
*/

const controller = new AbortController()

const timeout = setTimeout(()=>{
controller.abort()
}, REQUEST_TIMEOUT)


let response

try{

response = await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(payload),
signal:controller.signal
})

}catch(err){

clearTimeout(timeout)

if(err.name === "AbortError"){
throw new Error("Tempo limite da IA excedido")
}

console.error("Erro de conexão com IA:",err)

throw new Error("Falha de conexão com o servidor de IA")

}

clearTimeout(timeout)


/*
========================================
TRATAMENTO DE ERRO HTTP
========================================
*/

if(!response.ok){

let errorText = ""

try{
errorText = await response.text()
}catch{}

console.error("Erro HTTP:", response.status, errorText)

throw new Error("Erro ao processar análise facial")

}


/*
========================================
VALIDAÇÃO DO JSON
========================================
*/

let data

try{

data = await response.json()

}catch(err){

console.error("Resposta da IA não é JSON:",err)

throw new Error("Resposta inválida da IA")

}

return normalizarResultado(data)

}


/*
========================================
NORMALIZAR RESULTADO DA IA
========================================
*/

function normalizarResultado(data){

if(!data || typeof data !== "object"){
throw new Error("Estrutura de resposta inválida")
}

const sugestoes = data.sugestoes || {}

return {

tipo_pele: normalizeText(data.tipo_pele),

subtom: normalizeText(data.subtom),

formato_rosto: normalizeText(data.formato_rosto),

oleosidade: normalizeText(data.oleosidade),

linhas_expressao: normalizeText(data.linhas_expressao),

nivel_confianca: parseConfidence(data.nivel_confianca),

sugestoes:{

cores_base: normalizeText(sugestoes.cores_base),

cores_blush: normalizeText(sugestoes.cores_blush),

cores_batom: normalizeText(sugestoes.cores_batom),

destaque: normalizeText(sugestoes.destaque)

}

}

}


/*
========================================
UTILS
========================================
*/

function normalizeText(value){

if(value === undefined || value === null) return null

return String(value)
.trim()
.toLowerCase()
.replace(/</g,"")
.replace(/>/g,"")

}


function parseConfidence(value){

if(value === undefined || value === null) return null

const n = Number(value)

if(isNaN(n)) return null

return Math.max(0,Math.min(1,n))

}
