// ========================================
// VERIFICAÇÃO DIDÁTICA DO LOGIN
// ========================================

if (sessionStorage.getItem("logado") !== "sim") {
    window.location.href = "index.html";
}


// ========================================
// ARRAY E RECUPERAÇÃO DOS DADOS
// ========================================

let servicos = JSON.parse(localStorage.getItem("servicos")) || [];


// ========================================
// CREATE - CADASTRAR SERVIÇO
// ========================================

function cadastrar() {

    // CAPTURANDO OS DADOS
    let cliente = document.getElementById("cliente").value;
    let veiculo = document.getElementById("veiculo").value;
    let placa = document.getElementById("placa").value;
    let servico = document.getElementById("servico").value;
    let valor = Number(document.getElementById("valor").value);
    let data = new Date().toLocaleString("pt-BR");

    // VALIDANDO OS CAMPOS
    if (!cliente.trim() || !veiculo.trim() || !placa.trim() ||
        !servico.trim() || !Number.isFinite(valor) || valor <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // CRIANDO UM OBJETO
    let registro = { cliente, veiculo, placa, servico, valor, data };

    // ADICIONANDO AO ARRAY
    servicos.push(registro);

    // ATUALIZANDO O SISTEMA
    salvar();
    listar();
    gerarNota(servicos.length - 1);
    limpar();
}


// ========================================
// READ - LISTAR SERVIÇOS
// ========================================

function listar() {

    // ACESSANDO A TABELA
    let lista = document.getElementById("lista");

    // LIMPANDO A TABELA
    lista.innerHTML = "";

    // PERCORRENDO O ARRAY
    for (let i = 0; i < servicos.length; i++) {

        // CRIANDO UMA LINHA
        let linha = lista.insertRow();

        // CRIANDO AS COLUNAS
        for (let valor of Object.values(servicos[i])) {
            linha.insertCell().innerText = valor;
        }

        // CRIANDO OS BOTÕES DE AÇÃO
        linha.insertCell().innerHTML =
            `<button onclick="gerarNota(${i})">Nota</button>
             <button onclick="editar(${i})">Editar</button>
             <button onclick="excluir(${i})">Excluir</button>`;
    }

    // ATUALIZANDO O FATURAMENTO
    calcularTotal();
}


// ========================================
// UPDATE - EDITAR SERVIÇO
// ========================================

function editar(i) {

    // RECEBENDO OS NOVOS DADOS
    let servico = prompt("Novo serviço:", servicos[i].servico);
    let valor = prompt("Novo valor:", servicos[i].valor);

    // VERIFICANDO CANCELAMENTO
    if (servico === null || valor === null) return;

    // VALIDANDO OS DADOS
    if (!servico.trim() || !Number.isFinite(Number(valor)) ||
        Number(valor) <= 0) {
        alert("Dados inválidos!");
        return;
    }

    // ATUALIZANDO O OBJETO
    servicos[i].servico = servico;
    servicos[i].valor = Number(valor);

    // ATUALIZANDO O SISTEMA
    salvar();
    listar();
    gerarNota(i);
}


// ========================================
// DELETE - EXCLUIR SERVIÇO
// ========================================

function excluir(i) {

    // CONFIRMANDO A EXCLUSÃO
    if (confirm("Deseja excluir este serviço?")) {

        // REMOVENDO DO ARRAY
        servicos.splice(i, 1);

        // ATUALIZANDO O SISTEMA
        salvar();
        listar();

        // LIMPANDO A NOTA
        document.getElementById("nota").innerText = "";
    }
}


// ========================================
// GERAR NOTA DE SERVIÇO
// ========================================

function gerarNota(i) {

    // ACESSANDO O REGISTRO
    let s = servicos[i];

    // EXIBINDO A NOTA
    document.getElementById("nota").innerText =
        "--- NOTA DE SERVIÇO ---\n" +
        "Cliente: " + s.cliente + "\n" +
        "Veículo: " + s.veiculo + "\n" +
        "Placa: " + s.placa + "\n" +
        "Serviço: " + s.servico + "\n" +
        "Valor: R$ " + s.valor.toFixed(2) + "\n" +
        "Data: " + s.data + "\n" +
        "-----------------------";
}


// ========================================
// CALCULAR FATURAMENTO
// ========================================

function calcularTotal() {

    // VARIÁVEL ACUMULADORA
    let total = 0;

    // SOMANDO OS VALORES
    for (let s of servicos) {
        total += s.valor;
    }

    // EXIBINDO O FATURAMENTO
    document.getElementById("total").innerText =
        "R$ " + total.toFixed(2);

    // EXIBINDO A QUANTIDADE
    document.getElementById("quantidade").innerText =
        servicos.length;
}


// ========================================
// SALVAR DADOS NO LOCALSTORAGE
// ========================================

function salvar() {

    localStorage.setItem("servicos", JSON.stringify(servicos));
}


// ========================================
// LIMPAR OS CAMPOS
// ========================================

function limpar() {

    document.getElementById("cliente").value = "";
    document.getElementById("veiculo").value = "";
    document.getElementById("placa").value = "";
    document.getElementById("servico").value = "";
    document.getElementById("valor").value = "";
}


// ========================================
// IMPRIMIR SOMENTE A NOTA
// ========================================

function imprimir() {

    let nota = document.getElementById("nota").innerText;

    // VERIFICANDO SE EXISTE UMA NOTA
    if (!nota) {
        alert("Gere uma nota primeiro!");
        return;
    }

    // ABRINDO UMA NOVA JANELA
    let janela = window.open("", "_blank");

    if (!janela) {
        alert("Permita a abertura de pop-ups!");
        return;
    }

    // INSERINDO A NOTA COMO TEXTO
    let texto = janela.document.createElement("pre");
    texto.textContent = nota;
    janela.document.body.appendChild(texto);

    // IMPRIMINDO
    janela.focus();
    janela.print();
}


// ========================================
// SAIR DO SISTEMA
// ========================================

function sair() {

    // ENCERRANDO A SESSÃO
    sessionStorage.removeItem("logado");

    // RETORNANDO AO LOGIN
    window.location.href = "index.html";
}


// ========================================
// INICIALIZAÇÃO DO SISTEMA
// ========================================

listar();