alert("Boas vindas! Você está no jogo do número secreto!");
let numeroSecreto = 29;
let chute = prompt("Escolha um número entre 1 e 30");

if (numeroSecreto == chute){
    console.log("Você acertou o número secreto (numeroSecreto)!")
} else {
    console.log("Você errou! Esse não é o número numeroSecreto.")
}
