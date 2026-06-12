    let palavras = ["JAVASCRIPT", "HTML", "CSS", "LOGICA", "PROGRAMACAO", "WEB", "FRONTEND"];
    let palavraSecreta;
    let letrasErradas = [];
    let letrasCertas = [];
    let erros = 0;
    const maxErros = 6;

    function sortearPalavra() {
        let indice = Math.floor(Math.random() * palavras.length);
        palavraSecreta = palavras[indice];
    }

    function desenharPalavra() {
        const container = document.getElementById("palavra-secreta");
        container.innerHTML = "";
        
        for (let i = 0; i < palavraSecreta.length; i++) {
            let letra = palavraSecreta[i];
            let div = document.createElement("div");
            div.className = "letra-secreta";
            
            if (letrasCertas.includes(letra)) {
                div.innerHTML = letra;
            } else {
                div.innerHTML = "";
            }
            
            container.appendChild(div);
        }
    }

    function criarTeclado() {
        const teclado = document.getElementById("teclado");
        teclado.innerHTML = "";
        const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        
        for (let i = 0; i < letras.length; i++) {
            let btn = document.createElement("button");
            btn.innerHTML = letras[i];
            btn.className = "tecla";
            btn.onclick = function() {
                verificarLetra(letras[i]);
                this.disabled = true;
            };
            teclado.appendChild(btn);
        }
    }

    function verificarLetra(letra) {
        if (palavraSecreta.includes(letra)) {
            letrasCertas.push(letra);
            desenharPalavra();
            verificarVitoria();
        } else {
            erros++;
            desenharBoneco();
            verificarDerrota();
        }
    }

    function desenharBoneco() {
        document.getElementById("imagem").src = `img-transparente/png${erros}.png`;
    }

    function verificarVitoria() {
        let ganhou = true;
        for (let i = 0; i < palavraSecreta.length; i++) {
            if (!letrasCertas.includes(palavraSecreta[i])) {
                ganhou = false;
            }
        }
        
        if (ganhou) {
            document.getElementById("mensagem-texto").innerHTML = "PARABÉNS! VOCÊ VENCEU!";
            document.getElementById("mensagem-texto").style.color = "green";
            finalizarJogo();
        }
    }

    function verificarDerrota() {
        if (erros === maxErros) {
            document.getElementById("mensagem-texto").innerHTML = `QUE PENA! VOCÊ PERDEU! A PALAVRA ERA: ${palavraSecreta}`;
            document.getElementById("mensagem-texto").style.color = "red";
            finalizarJogo();
        }
    }

    function finalizarJogo() {
        const botoes = document.querySelectorAll(".tecla");
        botoes.forEach(btn => btn.disabled = true);
        document.getElementById("btn-reiniciar").style.display = "inline-block";
    }

    function reiniciarJogo() {
        erros = 1;
        letrasErradas = [];
        letrasCertas = [];
        document.getElementById("mensagem-texto").innerHTML = "";
        document.getElementById("btn-reiniciar").style.display = "none";
        document.getElementById("imagem").src = "img-transparente/png1.png";
        
        sortearPalavra();
        desenharPalavra();
        criarTeclado();
    }

    // Iniciar o jogo pela primeira vez
    sortearPalavra();
    desenharPalavra();
    criarTeclado();


    let personagem = localStorage.getItem("personagem");

let emoji = "";

if (personagem === "Homem de Ferro") {
    emoji = "🤖";
} 
else if (personagem === "Homem-Aranha") {
    emoji = "🕷️";
} 
else if (personagem === "Hulk") {
    emoji = "💚";
}else if (personagem === "Thor"){
    emoji = "🔨"
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("heroi").innerText =
    "Herói escolhido: " + emoji + " " + personagem;
});

function escolher(personagem){
    localStorage.setItem("personagem", personagem);
    window.location.href = "ecoler jogo.html";
}

