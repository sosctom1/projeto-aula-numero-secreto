alert("Boas vindas ao jogo do número secreto!");
let numeroSecreto = parseInt(Math.random () * 100 + 1);
console.log (numeroSecreto);
let chute;
let tentativas = 1;


while (chute != numeroSecreto) {
    chute = prompt ("Digite um número entre 1 e 100");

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


//if (tentativas > 1) {
 //   alert (`Você acertou o número secreto ${numeroSecreto} com ${tentativas} tentativas!`);
//} else { 
 //   alert (`Você acertou o número secreto ${numeroSecreto} com ${tentativas} tentativa!`);
