const display = document.getElementById("display");
const botoesNumeros = document.querySelectorAll(".num");
const botoesOperacoes = document.querySelectorAll(".op");
const botaoIgual = document.getElementById("equals");
const botaoLimpar = document.getElementById("clear");

let numeroAtual = "";
let numeroAnterior = "";
let operacaoAtual = "";
let resultadoMostrado = false;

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
}

function escolherOperacao(operacao) {
    if (numeroAtual === "" && numeroAnterior === "") {
        return;
    }

    if (numeroAtual === "" && numeroAnterior !== "") {
        operacaoAtual = operacao;
        return;
    }

    if (numeroAnterior !== "") {
        calcular();
    }

    numeroAnterior = numeroAtual;
    numeroAtual = "";
    operacaoAtual = operacao;
    resultadoMostrado = false;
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

    numeroAtual = String(resultado);
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = true;

    atualizarDisplay(numeroAtual);
}

function limparCalculadora() {
    numeroAtual = "";
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = false;

    atualizarDisplay("0");
}

function limparDados() {
    numeroAtual = "";
    numeroAnterior = "";
    operacaoAtual = "";
    resultadoMostrado = false;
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