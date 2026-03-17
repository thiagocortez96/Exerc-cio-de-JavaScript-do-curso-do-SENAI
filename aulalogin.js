function gerarTabuada() {
let num = parseInt(document.getElementById('numeroUsuario').value);
let areaResultado = document.getElementById('area-resultado');
    if (isNaN(num)) {
        areaResultado.innerHTML = "Por favor, digite um número válido.";
        return;
    }
    areaResultado.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
        let resultado = num * i;
        let tipo = "";

    if (resultado % 2 == 0) {
            tipo = "Par";
        } 
    else {
            tipo = "Ímpar";
        }
        areaResultado.innerHTML += `<p>${num} x ${i} = ${resultado} é ${tipo}</p>`;
    }

        let continuar = confirm("Deseja gerar a tabuada de outro número?");
        
        if (continuar) {
            let input = document.getElementById('numeroUsuario');
            input.value = "";
            input.focus();
        } 
        else {
            alert("Obrigado por utilizar o gerador!");
        }
}
