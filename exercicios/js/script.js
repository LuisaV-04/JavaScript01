// Exercício 05
function calcular() {
    // Entrada
    const valor1 = document.getElementById('valor1').value;
    const valor2 = document.getElementById('valor2').value;
    const valor3 = document.getElementById('valor3').value;

    //Processamento
    let calculo = (parseInt(valor1) + parseInt(valor2) + parseInt(valor3))/3;

    //Saída
    alert("A média final é: " + calculo);
}

//Exercício 06
function converter() {
    // Entrada
    const valor = document.getElementById('valor').value;
    const cotacao = document.getElementById('cotacao').value;

    //Processamento
    let resultado = valor/cotacao;

    //Saída
    alert("O resultado é " + resultado);
}

//Exercício 07
function calcularArea() {
    // Entrada
    const base = document.getElementById('base').value;
    const altura = document.getElementById('altura').value;

    //Processamento
    let area = (base * altura);

    //Saída
    alert("A área do retângulo é de " + area);
}

//Exercício 08
function idade() {
    // Entrada
    const anoNascimento = document.getElementById('nascimento').value;
    const anoAtual = document.getElementById('ano').value;

    //Processamento
    let idade = anoAtual - anoNascimento;

    //Saída
    alert("Sua idade é " + idade);
}