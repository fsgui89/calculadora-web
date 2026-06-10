const display = document.getElementById("display");
const botoesNumeros = document.querySelectorAll(".num");
const botoesOperacoes = document.querySelectorAll(".op");
const botaoIgual = document.getElementById("equals");
const botaoLimpar = document.getElementById("clear");
const listaHistorico = document.getElementById("historico");
const botaoLimparHistorico = document.getElementById("limparHistorico");

let numeroAtual = "";
let numeroAnterior = "";
let operacaoAtual = "";
let resultadoMostrado = false;

let historico = JSON.parse(localStorage.getItem("historicoCalculadora")) || [];
let sessaoCalculos = JSON.parse(sessionStorage.getItem("sessaoCalculadora")) || [];

function atualizarDisplay(valor) {
    display.textContent = valor;
}

function adicionarNumero(numero) {
    if (resultadoMostrado) {
        numeroAtual = "";
        resultadoMostrado = false;
    }

    if (numeroAtual === "0") {
        numeroAtual = numero;
    } else {
        numeroAtual += numero;
    }

    atualizarDisplay(numeroAtual);
    salvarUltimaOperacao();
}

function escolherOperacao(operacao) {
    if (numeroAtual === "" && numeroAnterior === "") {
        return;
    }

    if (numeroAtual === "" && numeroAnterior !== "") {
        operacaoAtual = operacao;
        salvarUltimaOperacao();
        return;
    }

    if (numeroAnterior !== "") {
        calcular();
    }

    numeroAnterior = numeroAtual;
    numeroAtual = "";
    operacaoAtual = operacao;
    resultadoMostrado = false;

    salvarUltimaOperacao();
}

function calcular() {
    if (numeroAnterior === "" || numeroAtual === "" || operacaoAtual === "") {
        return;
    }

    const anterior = Number(numeroAnterior);
    const atual = Number(numeroAtual);

    let resultado;

    switch (operacaoAtual) {
        case "+":
            resultado = anterior + atual;
            break;

        case "-":
            resultado = anterior - atual;
            break;

        case "*":
            resultado = anterior * atual;
            break;

        case "/":
            if (atual === 0) {
                atualizarDisplay("Erro");
                limparDados();
                return;
            }

            resultado = anterior / atual;
            break;

        default:
            return;
    }

    const operacaoCompleta = `${numeroAnterior} ${operacaoAtual} ${numeroAtual} = ${resultado}`;

    salvarHistorico(operacaoCompleta);
    salvarSessao(operacaoCompleta);

    numeroAtual = String(resultado);
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = true;

    atualizarDisplay(numeroAtual);
    salvarUltimaOperacao();
}

function limparCalculadora() {
    numeroAtual = "";
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = false;

    atualizarDisplay("0");
    salvarUltimaOperacao();
}

function limparDados() {
    numeroAtual = "";
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = false;

    salvarUltimaOperacao();
}

function converterIdParaOperacao(id) {
    if (id === "add") {
        return "+";
    }

    if (id === "sub") {
        return "-";
    }

    if (id === "mul") {
        return "*";
    }

    if (id === "div") {
        return "/";
    }
}

function salvarHistorico(operacao) {
    historico.push(operacao);

    localStorage.setItem("historicoCalculadora", JSON.stringify(historico));

    renderizarHistorico();
}

function salvarSessao(operacao) {
    sessaoCalculos.push(operacao);

    sessionStorage.setItem("sessaoCalculadora", JSON.stringify(sessaoCalculos));
}

function renderizarHistorico() {
    listaHistorico.innerHTML = "";

    if (historico.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Nenhum cálculo realizado ainda.";
        listaHistorico.appendChild(item);
        return;
    }

    historico.forEach((operacao) => {
        const item = document.createElement("li");
        item.textContent = operacao;
        listaHistorico.appendChild(item);
    });
}

function limparHistorico() {
    historico = [];

    localStorage.removeItem("historicoCalculadora");

    renderizarHistorico();
}

function salvarUltimaOperacao() {
    const dadosCalculadora = {
        numeroAtual,
        numeroAnterior,
        operacaoAtual,
        resultadoMostrado
    };

    localStorage.setItem("ultimaOperacaoCalculadora", JSON.stringify(dadosCalculadora));
}

function recuperarUltimaOperacao() {
    const dadosSalvos = localStorage.getItem("ultimaOperacaoCalculadora");

    if (!dadosSalvos) {
        return;
    }

    const dados = JSON.parse(dadosSalvos);

    numeroAtual = dados.numeroAtual || "";
    numeroAnterior = dados.numeroAnterior || "";
    operacaoAtual = dados.operacaoAtual || "";
    resultadoMostrado = dados.resultadoMostrado || false;

    if (numeroAtual !== "") {
        atualizarDisplay(numeroAtual);
    } else {
        atualizarDisplay("0");
    }
}

botoesNumeros.forEach((botao) => {
    botao.addEventListener("click", () => {
        adicionarNumero(botao.id);
    });
});

botoesOperacoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const operacao = converterIdParaOperacao(botao.id);
        escolherOperacao(operacao);
    });
});

botaoIgual.addEventListener("click", calcular);

botaoLimpar.addEventListener("click", limparCalculadora);

botaoLimparHistorico.addEventListener("click", limparHistorico);

document.addEventListener("keydown", (event) => {
    const tecla = event.key;

    if (tecla >= "0" && tecla <= "9") {
        adicionarNumero(tecla);
        destacarBotao(tecla);
    }

    if (tecla === "+") {
        escolherOperacao("+");
        destacarBotao("add");
    }

    if (tecla === "-") {
        escolherOperacao("-");
        destacarBotao("sub");
    }

    if (tecla === "*") {
        escolherOperacao("*");
        destacarBotao("mul");
    }

    if (tecla === "/") {
        escolherOperacao("/");
        destacarBotao("div");
    }

    if (tecla === "Enter" || tecla === "=") {
        calcular();
        destacarBotao("equals");
    }

    if (tecla === "Escape" || tecla.toLowerCase() === "c") {
        limparCalculadora();
        destacarBotao("clear");
    }
});

function destacarBotao(id) {
    const botao = document.getElementById(id);

    if (!botao) {
        return;
    }

    botao.classList.add("pressionado");

    setTimeout(() => {
        botao.classList.remove("pressionado");
    }, 150);
}

recuperarUltimaOperacao();
renderizarHistorico();