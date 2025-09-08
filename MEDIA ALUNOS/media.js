let notas = [];
let notaAzul = [];
let soma = 0;
let quantidade = 5

function mediaAprovado() {

    for (let i = 0; i < quantidade; i++) {
    let nota = prompt('Entre com a ' + i + 'nota')
    notas.push(nota)

    if (nota >= 6) {
            notaAzul.push(nota[i]);
        }
    }

    for (let index = 0; index < notas.length; index++){
        soma += notas[index]        
    }
    
    let mediaNotas = soma/quantidade;

    if (mediaNotas > 6 && notaAzul.length >= 3) {
        document.writeln('Aprovado, com media: ' + parseInt(mediaNotas))
        
    } else {
        document.writeln('Reprovado, com media: ' + parseInt (mediaNotas))
    }

}
 mediaAprovado();
