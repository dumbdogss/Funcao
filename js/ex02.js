function ler() { 
    let n1 = parseInt(prompt("Valor 1:"));
    let n2 = parseInt(prompt("Valor 2:"));
    let n3 = parseInt(prompt("Valor 3:"));

    return [n1, n2, n3];
}

function multiplicar(n1, n2, n3) {
    return n1 * n2 * n3;
}

function exibir(resultado) {
    alert("Resultado = " + resultado);
}

var valores = ler();
var resultado = multiplicar(valores[0], valores[1], valores[2]);
exibir(resultado);