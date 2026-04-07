/*
MÓDULO: imageTools

Responsável por:
✔ redimensionar imagens
✔ comprimir
✔ converter para base64

Usado em:
- análise facial IA
- fotos antes/depois
- portfólio
- upload storage

Revisão: arquitetura segura e preparada para produção
*/


/*
CONFIGURAÇÕES GLOBAIS
*/

// MUDANÇA
// resolução ideal para análise IA
const MAX_SIZE = 1024

// MUDANÇA
// qualidade JPEG equilibrada
const JPEG_QUALITY = 0.82

// MUDANÇA
// tamanho máximo permitido (10MB)
const MAX_FILE_SIZE = 10 * 1024 * 1024



/*
FUNÇÃO
Validação de arquivo antes do processamento
*/

export function validateImage(file){

if(!file)
throw new Error("Arquivo não informado.")


// SEGURANÇA
// valida tipo
if(!file.type.startsWith("image/"))
throw new Error("Arquivo não é uma imagem válida.")


// SEGURANÇA
// evita upload gigante
if(file.size > MAX_FILE_SIZE)
throw new Error("Imagem excede 10MB.")

}




/*
FUNÇÃO
Redimensiona e comprime imagem
*/

export async function compressImage(file){

// MUDANÇA
// valida arquivo antes de processar
validateImage(file)


return new Promise((resolve,reject)=>{

const img = new Image()

// [OTIMIZAÇÃO BOLT]
// Uso de URL.createObjectURL ao invés de FileReader.readAsDataURL
// para reduzir overhead de CPU e consumo de memória (evita conversão para base64)
const url = URL.createObjectURL(file)

img.src = url


img.onload = () => {

// Libera memória imediatamente após carregar na GPU do navegador
URL.revokeObjectURL(url)

let width = img.width
let height = img.height


/*
MUDANÇA
resize proporcional mantendo aspecto
*/

if(width > height){

if(width > MAX_SIZE){

height = height * (MAX_SIZE / width)
width = MAX_SIZE

}

}else{

if(height > MAX_SIZE){

width = width * (MAX_SIZE / height)
height = MAX_SIZE

}

}


/*
MUDANÇA
canvas offscreen melhora performance
*/

const canvas = document.createElement("canvas")

canvas.width = width
canvas.height = height

const ctx = canvas.getContext("2d",{alpha:false})


ctx.drawImage(img,0,0,width,height)



/*
MUDANÇA
toBlob async mais eficiente que base64 direto
*/

canvas.toBlob(blob => {

if(!blob){

reject(new Error("Falha na compressão da imagem."))
return

}

resolve(blob)

},"image/jpeg",JPEG_QUALITY)

}


img.onerror = () => {
URL.revokeObjectURL(url)
reject(new Error("Erro ao carregar imagem."))
}

})

}




/*
FUNÇÃO
Blob → Base64

Necessário para enviar para IA
*/

export function blobToBase64(blob){

return new Promise((resolve,reject)=>{

const reader = new FileReader()

reader.onloadend = () => {

resolve(reader.result)

}

reader.onerror = () =>
reject(new Error("Erro ao converter imagem para base64."))

reader.readAsDataURL(blob)

})

}
