const tempoRestante = document.getElementById("tempo-restante");
tempoRestante.innerHTML = "15:00";
let tempo = 15 * 60; // 15 minutos em segundos

const cronometro = setInterval(() => {
    if (tempo <= 0) {
        tempoRestante.innerHTML = "00:00";
        clearInterval(cronometro);
        return;
    }

    const minutos = Math.floor(tempo / 60);
    const segundos = tempo % 60;
    tempoRestante.innerHTML = `${minutos.toString().padStart(2, "0")}:${segundos.toString().padStart(2, "0")}`;
    tempo--;
}, 1000);

const questaoNumero = document.getElementById("questao-numero");
const enunciadoQuestao = document.getElementById("enunciado-questao");
const alternativaA = document.getElementById("alternativa-a");
const alternativaB = document.getElementById("alternativa-b");
const alternativaC = document.getElementById("alternativa-c");
const alternativaD = document.getElementById("alternativa-d");
const radiosAlternativas = document.querySelectorAll('input[type="radio"]');
const letras = ["a", "b", "c", "d"];

let indiceAtual = 0;

const questoes = [
    {
        enunciado: "Qual das seguintes é uma linguagem de programação popular para o desenvolvimento de páginas web multimídia?",
        alternativas: {
            a: "A. JavaScript",
            b: "B. COBOL",
            c: "C. COBOL",
            d: "D. COBOL"
        },
        correta: "a",
        respostaMarcada: null
    },
    {
        enunciado: "Qual tag HTML é usada para criar um parágrafo de texto?",
        alternativas: {
            a: "A. <p>",
            b: "B. <h1>",
            c: "C. <br>",
            d: "D. <ul>"
        },
        correta: "a",
        respostaMarcada: null
    },
    {
        enunciado: "Qual propriedade CSS é usada para alterar a cor do texto de um elemento?",
        alternativas: {
            a: "A. background-color",
            b: "B. font-size",
            c: "C. color",
            d: "D. border-color"
        },
        correta: "c",
        respostaMarcada: null
    },
    {
        enunciado: "Qual método seleciona um elemento HTML pelo seu atributo id no JavaScript?",
        alternativas: {
            a: "A. document.getElementById()",
            b: "B. document.querySelectorAll()",
            c: "C. document.getElementsByClassName()",
            d: "D. document.createElement()"
        },
        correta: "a",
        respostaMarcada: null
    },
    {
        enunciado: "Qual tag HTML é utilizada para inserir uma imagem em uma página?",
        alternativas: {
            a: "A. <link>",
            b: "B. <img>",
            c: "C. <src>",
            d: "D. <picture-box>"
        },
        correta: "b",
        respostaMarcada: null
    },
    {
        enunciado: "No CSS, qual símbolo vem antes do nome de uma classe no seletor?",
        alternativas: {
            a: "A. # (jogo da velha)",
            b: "B. . (ponto)",
            c: "C. @ (arroba)",
            d: "D. $ (cifrão)"
        },
        correta: "b",
        respostaMarcada: null
    },
    {
        enunciado: "Em JavaScript, qual palavra-chave declara uma variável cujo valor não deve ser reatribuído?",
        alternativas: {
            a: "A. var",
            b: "B. let",
            c: "C. const",
            d: "D. static"
        },
        correta: "c",
        respostaMarcada: null
    },
    {
        enunciado: "Qual tag HTML cria um hiperlink para outra página ou site?",
        alternativas: {
            a: "A. <link>",
            b: "B. <href>",
            c: "C. <a>",
            d: "D. <url>"
        },
        correta: "c",
        respostaMarcada: null
    },
    {
        enunciado: "Qual propriedade CSS controla o espaçamento interno entre o conteúdo e a borda de um elemento?",
        alternativas: {
            a: "A. margin",
            b: "B. padding",
            c: "C. gap",
            d: "D. width"
        },
        correta: "b",
        respostaMarcada: null
    },
    {
        enunciado: "Em JavaScript, qual estrutura é usada para armazenar uma lista ordenada de valores?",
        alternativas: {
            a: "A. Array",
            b: "B. Boolean",
            c: "C. Number",
            d: "D. String"
        },
        correta: "a",
        respostaMarcada: null
    }
];

const resultadoProva = document.getElementById("resultado-prova");
const resumoAcertos = document.getElementById("resumo-acertos");
const resumoErros = document.getElementById("resumo-erros");
const btnFinalizar = document.getElementById("finalizar-prova");

function finalizarProva() {
    tempo = 0;
    tempoRestante.innerHTML = "00:00";
    clearInterval(cronometro);

    let acertos = 0;
    let erros = 0;

    questoes.forEach((questao) => {
        if (questao.respostaMarcada === questao.correta) {
            acertos++;
        } else {
            erros++;
        }
    });

    if (resumoAcertos && resumoErros && resultadoProva) {
        resumoAcertos.textContent = `Acertos: ${acertos} de ${questoes.length}`;
        resumoErros.textContent = `Erros: ${erros} de ${questoes.length}`;
        resultadoProva.style.display = "block";
    }
}

if (btnFinalizar) {
    btnFinalizar.addEventListener("click", finalizarProva);
}

radiosAlternativas.forEach((radio, index) => {
    radio.addEventListener("change", () => {
        questoes[indiceAtual].respostaMarcada = letras[index];
        atualizarStatusQuestoes();
    });
});

function mostrarQuestao() {
    const atual = questoes[indiceAtual];
    questaoNumero.textContent = `Questão ${indiceAtual + 1} de ${questoes.length}`;
    enunciadoQuestao.innerHTML = `<b>${atual.enunciado}</b>`;
    alternativaA.textContent = atual.alternativas.a;
    alternativaB.textContent = atual.alternativas.b;
    alternativaC.textContent = atual.alternativas.c;
    alternativaD.textContent = atual.alternativas.d;

    radiosAlternativas.forEach((radio, index) => {
        radio.checked = atual.respostaMarcada === letras[index];
    });

    atualizarStatusQuestoes();
}

function proximaQuestao() {
    if (indiceAtual < questoes.length - 1) {
        indiceAtual++;
        mostrarQuestao();
    }
}

function questaoAnterior() {
    if (indiceAtual > 0) {
        indiceAtual--;
        mostrarQuestao();
    }
}

function irParaQuestao(numero) {
    const indice = numero - 1;
    if (indice >= 0 && indice < questoes.length) {
        indiceAtual = indice;
        mostrarQuestao();
    }
}

const botoesStatus = document.querySelectorAll(".questao-status");

botoesStatus.forEach((botao, index) => {
    botao.addEventListener("click", () => {
        irParaQuestao(index + 1);
    });
});

function atualizarStatusQuestoes() {
    botoesStatus.forEach((botao, index) => {
        const respondida = questoes[index].respostaMarcada !== null;
        botao.classList.toggle("respondida", respondida);
        botao.classList.toggle("nao-respondida", !respondida);
    });
}

mostrarQuestao();