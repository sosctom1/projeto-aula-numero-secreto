console.log ("Bem Vindo");
let nome = ("Juliano");
console.log ("Olá " + nome);

alert ("Olá " + nome);
let linguagem = prompt ("Qual a linguagem de programação que você mais gosta ?");
console.log (linguagem);


let valor1 = 10;
let valor2 = 20;
let soma = valor1 + valor2;
console.log ("A soma de " + valor1 + " e " + valor2 + " é igual a " + soma);

let valor3 = 15;
let valor4 = 5;
let subtracao = valor3 - valor4;
console.log ("A subtração de " + valor3 + " e " + valor4 + " é igual a " + subtracao);

let idade = Number(prompt ("Digite sua idade:"));
if (idade >= 18) {
    console.log ("Você é maior de idade.");
}
else {
    console.log ("Você é menor de idade.");
}

let numero = Number(prompt ("Digite um número:"));
if (numero > 0) {
    console.log ("O número é positivo.");
}
    else if (numero < 0) {
    console.log ("O número é negativo.");
    }
    else {
    console.log ("O número é zero.");
}

let contador = 1;
while (contador <= 10) {
    console.log (contador);
    contador = contador + 1;
}

let nota = Number(prompt ("Digite a nota do aluno:"));
if (nota >= 7) {
    console.log ("Aluno aprovado.");
}
else {
    console.log ("Aluno reprovado.");
}

let numeroaleatorio = (Math.random ());
console.log (numeroaleatorio);

let numeroaleatorio2 = parseInt (Math.random () * 10 + 1);
console.log (numeroaleatorio2);

let numeroaleatorio3 = parseInt (Math.random () * 1000 + 1);
console.log (numeroaleatorio3);
