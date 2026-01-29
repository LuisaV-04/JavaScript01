function calcular() {
    // Entrada
    const valor = document.getElementById('valor').value;

    //Processamento
    let calculo = (valor * 9/5) + parseInt(32);

    //Saída
    alert(calculo);
}