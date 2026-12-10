// IMPORTANDO A BIBLIOTECA
const rl = require("readline-sync");

// LOGIN DO PROPRIETÁRIO
let usuario = rl.question("Usuario: ");
let senha = rl.question("Senha: ", { hideEchoBack: true });

// VALIDANDO O LOGIN
if (usuario !== "admin" || senha !== "123") {
    console.log("Login falhou!");
    process.exit();
}

console.log("Login bem-sucedido!");

// RECEBENDO OS DADOS
let cliente = rl.question("Nome do cliente: ");
let veiculo = rl.question("Veiculo: ");
let placa = rl.question("Placa: ");
let servico = rl.question("Servico realizado: ");
let valor = Number(rl.question("Valor: "));
let data = new Date().toLocaleString("pt-BR");

// VALIDANDO OS DADOS
if (!cliente.trim() || !veiculo.trim() || !placa.trim() ||
    !servico.trim() || !Number.isFinite(valor) || valor <= 0) {
    console.log("Dados invalidos!");
    process.exit();
}

// GERANDO A NOTA
console.log("\n--- NOTA DE SERVICO ---");
console.log("Cliente:", cliente);
console.log("Veiculo:", veiculo);
console.log("Placa:", placa);
console.log("Servico:", servico);
console.log("Valor: R$", valor.toFixed(2));
console.log("Data:", data);
console.log("-----------------------");