var nP, nL, nT

function calcularMedia(nP, nL, nT){
    var media
    media = ((nP*7)+(nL*1)+(nT*2))/(7+1+2)
    return media 
}

function verificar(media){
    if(media>=7){
        alert("Aluno aprovado com a nota: "+media)
    }
    else if(media < 4){
        alert("Aluno reprovado com a nota: "+media)
    }
    else{
        alert("Aluno está de exame, com a nota: "+media)
    }
}

nP = parseFloat(prompt("Digite a nota da prova: "))
nL = parseFloat(prompt("Digite a nota da lista: "))
nT = parseFloat(prompt("Digite a nota do trabalho: "))

var mediaFinal = calcularMedia(nP, nT, nL);
verificar(mediaFinal);

