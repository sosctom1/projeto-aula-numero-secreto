let numero = prompt("Digite um número:");

// Converte o valor para número
numero = Number(numero);

if (!isNaN(numero)) {
    if (numero > 0) {
        alert("O número é positivo.");
    } else if (numero < 0) {
        alert("O número é negativo.");
    } else {
        alert("O número é zero.");
    }
} else {
    alert("Por favor, insira um número válido.");
}