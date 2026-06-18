let titulo = document .querySelector ("h1");
titulo.innerHTML = "Hora do Desafio";

function verificarChute() {
    console.log("O botão foi clicado!");
}   

function mostrarAlerta() {
    alert("Eu amo JS");
}

let Cidade;
function Viagem() {
   Cidade = prompt("Digite uma Cidade do Brasil");
   alert (" Eu estive em " + Cidade + " e lembrei de você ");
}

function Calcularsoma() {
    let numero1 = prompt("Digite o primeiro número");
    let numero2 = prompt("Digite o segundo número");
    let soma = Number(numero1) + Number(numero2);
    alert ("Resultado" + soma);
}