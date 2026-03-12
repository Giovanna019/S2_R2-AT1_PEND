const botao = document.getElementById("btn")

botao.addEventListener("click", function(){

let nome = document.getElementById("nome").value

document.getElementById("mensagem").textContent = "Olá " + nome

})