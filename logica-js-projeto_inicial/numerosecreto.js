alert("Boas vindas ao jogo do número secreto!");
let numeroMaximo = 5000
let numeroSecreto = parseInt(Math.random () * numeroMaximo + 1);
console.log (numeroSecreto);
let chute;
let tentativas = 1;


while (chute != numeroSecreto) {
    chute = prompt (`Digite um número entre 1 e ${numeroMaximo}:`);

    if (chute == numeroSecreto) {
        break;
}  else { 
    if (chute > numeroSecreto) {
        alert (`O número secreto é menor do que   ${chute}`);
        }    else {
        alert (`O número secreto é maior do que   ${chute}`);

    }
    tentativas ++;

    }  
}

let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
alert (`Você acertou o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`)

