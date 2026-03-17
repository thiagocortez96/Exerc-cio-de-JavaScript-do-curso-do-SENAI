function contarAteVinte() 
{const areaContagem = document.getElementById('resultado-contagem');
    areaContagem.innerHTML = "";

    for (let i = 1; i <= 20; i++) {
        const span = document.createElement('span');
        let texto;
        if (i % 3 == 0) 
            {texto = "Thiago";}
        else 
            {texto = i;}
        span.innerText = texto + (i < 20 ? ", " : "."); 
        areaContagem.appendChild(span);
    }
}
