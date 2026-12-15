const button = document.querySelector("button")
const chiclete = document.getElementById("#chicletinho")
const alfabeto = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m" ,"n" ,"o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
let lista = []
let preco = 10
function gerarCodigoSKU() {
    let SKU = ""
    for (let i = 0; i < 3; i++) {
        SKU += alfabeto[Math.floor(Math.random() * alfabeto.length)].toUpperCase()
    }
    SKU += "-"
    for (let i = 0; i <= 3; i++) {
        let numero = Math.floor(Math.random() * 10)
        SKU += numero
    }
    return SKU
}
button.addEventListener("click", () => {
    alert("ewe")
})