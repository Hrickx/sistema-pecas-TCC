document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Pegando os dados dos inputs
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Logica de teste
        console.log("Iniciando login...");

        // Feedback visual simples
        const btn = document.getElementById('btnLogin');
        btn.textContent = "Carregando...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        setTimeout(() => {
            if (email === "admin@pecas.com" && password === "123456") {
                alert("Sucesso! Bem-vindo ao sistema.");
                // Aqui redirecionaríamos para a próxima tela
            } else {
                alert("Erro: E-mail ou senha incorretos.");
                btn.textContent = "Acessar Sistema";
                btn.style.opacity = "1";
                btn.disabled = false;
            }
        }, 1000); // Simula um atraso de rede de 1 segundo
    });
});