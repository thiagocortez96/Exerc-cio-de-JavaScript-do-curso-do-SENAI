let saldo = 1000.00;
let extrato = [];

function executarBanco() {
    let opcao = parseInt(document.getElementById('opcaoUsuario').value);
    let painel = document.getElementById('painel');

    switch (opcao) {
        case 1:
            painel.innerHTML = `<h3>Seu saldo atual é: R$ ${saldo.toFixed(2)}</h3>`;
            break;

        case 2:
            painel.innerHTML = "<h3>Extrato Detalhado:</h3>" + extrato.join("<br>");
            break;

        case 3:
            let valorDeposito = parseFloat(prompt("Digite o valor para depósito:"));
            
            if (!isNaN(valorDeposito) && valorDeposito > 0) {
            saldo += valorDeposito;
            extrato.push(`Depósito: R$ ${valorDeposito.toFixed(2)}`);
            painel.innerHTML = `<h3>Depósito de R$ ${valorDeposito.toFixed(2)} realizado com sucesso!</h3>`;
            } 

            else {
            alert("Valor inválido para depósito.");
            }
            break;

        case 4:
            painel.innerHTML = "<h3>Sessão encerrada. Obrigado por utilizar nosso banco!</h3>";
            document.getElementById('opcaoUsuario').disabled = true;
            break;

        default:
            painel.innerHTML = "<h3 style='color: red;'> Opção inválida. Tente novamente.</h3>";
            break;
    }
}