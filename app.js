// alert("Boas vindas ao nosso site!");
// let numeroSecreto = 29;
// let chute = prompt("Escolha um número entre 1 e 30");

// if (numeroSecreto == chute){
//     alert(`Você acertou o número secreto ${numeroSecreto}!`)
// } else {
//     alert("Você errou :(")
// }


// Desafios
// Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".
alert("Boas vindas!");

let dia = prompt("Que dia da semana é hoje?");

switch (dia) {
    case "sábado":
    case "domingo":
        alert("Bom fim de semana!");
        break;
    case "segunda":
    case "terça":
    case "quarta":
    case "quinta":
    case "sexta":
        alert("Boa semana!");
        break;
    default:
        alert("Dia inválido, tente novamente!");
}

// Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.
let numero = prompt("Digite um número e diremos se positivo ou negativo");

if (numero < 0) {
    alert("Este número é negativo");
} else {
    alert("Este número é positivo");
}

// Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".
let pontos = prompt("Digite a sua pontuação:");

if (pontos >= 100) {
    alert("Parabéns, você venceu!");
} else {
    alert("Tente novamente para ganhar.")
}
// Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.

// Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.