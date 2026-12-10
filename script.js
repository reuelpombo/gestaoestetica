// FUNÇÃO DE LOGIN
function login() {

    // RECEBENDO OS DADOS
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    // VALIDANDO O LOGIN
    if (usuario === "admin" && senha === "123") {

        // SALVANDO A SESSÃO DIDÁTICA
        sessionStorage.setItem("logado", "sim");

        // ENTRANDO NO DASHBOARD
        window.location.href = "dashboard.html";

    } else {

        // EXIBINDO MENSAGEM DE ERRO
        document.getElementById("resultado").innerText =
            "Usuário ou senha incorretos!";
    }
}
