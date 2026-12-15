const button = document.querySelector("button")
const nome = document.querySelector("#nome")
const preco = document.querySelector("#preco")
const quantidade = document.querySelector("#quantidade")
const resposta = document.querySelector("#mensagem")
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
button.addEventListener("click", event => {
    event.preventDefault()
    if (nome.value == "") {
        nome.style.backgroundColor = "rgba(200, 0, 0, 0.84)"
    }
    else if (preco.value == "0") {
        preco.style.backgroundColor = "rgba(200, 0, 0, 0.84)"
    }
    else if (quantidade.value = "0") {
        quantidade.style.backgroundColor = "rgba(200, 0, 0, 0.84)"
    }
    else {
        resposta.textContent = "cadastro realizado com sucesso"
    }
})