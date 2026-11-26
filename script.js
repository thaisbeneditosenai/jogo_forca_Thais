var palavras = [
    "GATO",
    "CASA",
    "BOLA",
    "LIVRO",
    "CARRO",
    "PRAIA",
    "ESCOLA",
    "JANELA",
    "SAPATO",
    "CAMISA",
    "PIPOCA",
    "CACHORRO",
    "COMPUTADOR",
    "ELEFANTE",
    "CHOCOLATE"
];

var palavraSecreta = "";
var palavraOculta = [];
var tentativas = 10;
var letrasDigitadas = [];
var jogoAcabou = false;

function iniciarJogo() {
    var indiceAleatorio = Math.floor(Math.random() * palavras.length);
    palavraSecreta = palavras[indiceAleatorio];

    tentativas = 10;
    palavraOculta = [];
    letrasDigitadas = [];
    jogoAcabou = false;

    for (var i = 0; i < palavraSecreta.length; i++) {
        palavraOculta.push("*");
    }

    atualizarTela();
    document.getElementById("mensagem").innerText = "";
    document.getElementById("letras-usadas").innerText = "Letras usadas: nenhuma";
    document.getElementById("controles").style.display = "block";
    document.getElementById("btn-reiniciar").style.display = "none";
    document.getElementById("campo-letra").value = "";
    document.getElementById("campo-letra").focus();

    for (var i = 1; i <= 10; i++) {
        document.getElementById("parte" + i).style.display = "none";
    }
}

function atualizarTela() {
    var textoPalavra = "";
    for (var i = 0; i < palavraOculta.length; i++) {
        textoPalavra = textoPalavra + palavraOculta[i];
    }

    document.getElementById("palavra-tela").innerText = textoPalavra;
    document.getElementById("numero-tentativas").innerText = tentativas;
}

function verificarLetra() {
    if (jogoAcabou == true) {
        return;
    }

    var campo = document.getElementById("campo-letra");
    var letra = campo.value.toUpperCase();

    campo.value = "";
    campo.focus();

    if (letra == "" || letra < "A" || letra > "Z") {
        document.getElementById("mensagem").style.color = "#d97706";
        document.getElementById("mensagem").innerText = "Digite uma letra válida!";
        return;
    }

    for (var i = 0; i < letrasDigitadas.length; i++) {
        if (letrasDigitadas[i] == letra) {
            document.getElementById("mensagem").style.color = "#d97706";
            document.getElementById("mensagem").innerText = "Você já tentou a letra " + letra + "!";
            return;
        }
    }

    document.getElementById("mensagem").innerText = "";
    letrasDigitadas.push(letra);
    document.getElementById("letras-usadas").innerText = "Letras usadas: " + letrasDigitadas.join(", ");

    var acertouAlguma = false;

    for (var i = 0; i < palavraSecreta.length; i++) {
        if (palavraSecreta[i] == letra) {
            palavraOculta[i] = letra;
            acertouAlguma = true;
        }
    }

    if (acertouAlguma == false) {
        tentativas = tentativas - 1;
        var numeroDoErro = 10 - tentativas;
        document.getElementById("parte" + numeroDoErro).style.display = "block";
    }

    atualizarTela();

    var aindaTemAsterisco = false;
    for (var i = 0; i < palavraOculta.length; i++) {
        if (palavraOculta[i] == "*") {
            aindaTemAsterisco = true;
        }
    }

    if (aindaTemAsterisco == false) {
        jogoAcabou = true;
        document.getElementById("mensagem").style.color = "#16a34a";
        document.getElementById("mensagem").innerText = "ACERTOOU!!";
        finalizarJogo();
    } else if (tentativas <= 0) {
        jogoAcabou = true;
        document.getElementById("mensagem").style.color = "#dc2626";
        document.getElementById("mensagem").innerText = "PERDEU!! A palavra era: " + palavraSecreta;
        finalizarJogo();
    }
}

function finalizarJogo() {
    document.getElementById("controles").style.display = "none";
    document.getElementById("btn-reiniciar").style.display = "inline-block";
}

document.getElementById("campo-letra").addEventListener("keypress", function(evento) {
    if (evento.key === "Enter") {
        verificarLetra();
    }
});

iniciarJogo();