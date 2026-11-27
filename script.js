const botoes = document.querySelectorAll("button");
    botões.forEach(function (botao){
    //instruções para cada botão});
    let curtiu = false; 
    botao.addEventListenner("click", botaoClicado);
    function botaoClicado(){
        let texto = botao.querySelector("span");
        console.log("fui clicado");
        if (curtiu === false){
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    }
    });

    const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

    btnTemaEscuro.addEventListenner("click", mudaTema);

    function mudaTema(){
        const corpoPagina = document.body;
        if (corpoPagina.classList. contains("tema-escuro")){
        corpoPagina.classList.remove("tema-escuro");
        }else{
            corpoPagina.classList.add("tema-escuro");
        }
    }
