const body = document.body
const button = document.querySelector("button")
const chiclete = document.querySelector("#chicletinho")
const alfabeto = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m" ,"n" ,"o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
let lista = []
let preco = 10
function gerarCodigoSKU(item) {
    let SKU = ""
    for (let i = 0; i < 4; i++) {
        SKU += alfabeto[Math.floor(Math.random() * alfabeto.length)]
    }
    for (let i = 0; i <= 4; i++) {
        let numero = Math.floor(Math.random() * 10)
        SKU += numero
    }
    return SKU
}
button.addEventListener("click", () => {
    chiclete.textContent = gerarCodigoSKU
    console.log(SKU)
})