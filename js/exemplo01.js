/*Função sem retorno */
function somar()
{
    var n1, n2, r

    n1=3
    n2=4

    r=n1+n2

    alert("Resultado da soma = "+r)
}

somar()

for(var i=0; i<1; i++){
    somar()
} 

/*Funções com parametros */
function subtrair(n1, n2){
    var r

    r = n1 - n2
    alert("Resultado da subtração = "+r)
}

subtrair(8,3)

/*Função com parametro e com retorno */
function multiplicar(n1, n2)
{
    var r
    r = n1 * n2

    return r
}

var resultado 

resultado = multiplicar(9, 5)
    alert("Resultado multiplicação = "+resultado)

/* Exercícios*/
/* 1 - Crie uma função que leia 3 valores digitados pelo usuário, realize a multiplicação dos valores e apresente em tela. A função deve ser  com parametro e não precisa ter retorno*/ 