let nomes = ["Ana", "Bruno", "Carla"];
let notas = [9.5, 5.0, 8.5];

function mostrarNotas()
{const lista = document.getElementById('lista-alunos');

for (let i = 0; i < nomes.length; i++) {
    
    let nomeAtual = nomes[i];
    let notaAtual = notas[i];
    let situacao = ""; 
    if (notaAtual >= 7) {
        situacao = "APROVADO";
    } else {
        situacao = "REPROVADO";
    }

    const p = document.createElement('p');
    p.innerText = `${nomeAtual} - Nota: ${notaAtual} - Status: ${situacao}`;
    lista.appendChild(p);
}
}