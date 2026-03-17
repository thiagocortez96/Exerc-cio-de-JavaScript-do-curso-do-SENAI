function buscarNumero()
{
    /*função inicial*/
    let numeros = [];
    for(let i=0; i<5; i++){
        let numero= (prompt("Digite um número"+(i+1)));
        numeros.push(numero);
    }

    let numeroscom3 = []
    for(let i=0;i<nuemeros.length;i++){
    /*função para verificar*/
    if(numeros[i].includes("3")){
        numeroscom3.push(numeros[i])
        document.getElementById("resposta").
        innerHTML = "o vetor que contém o número 3 é: " + nuemros
    }

    if(numeroscom3.length >0){
        document.getElementById ("resposta")
        innerHTML = "o vetor que contém o número 3 é: " + nuemros
    }

    else{
        document.getElementById("resposta")
        innerHTML = "o vetor que não contem o número 3 é: " + numeros
    }
}
}