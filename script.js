const formulario = document.getElementById("form-contato");
const mensagemFormulario = document.getElementById("mensagem-formulario");

function mostrarMensagem(texto, tipo = "sucesso") {
    mensagemFormulario.textContent = texto;
    mensagemFormulario.classList.toggle("erro", tipo === "erro");
}

function campoVazio(valor) {
    return valor.trim().length === 0;
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function telefoneValido(telefone) {
    const apenasNumeros = telefone.replace(/\D/g, "");
    return apenasNumeros.length >= 10 && apenasNumeros.length <= 11;
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dados = {
        nomeTutor: document.getElementById("nomeTutor").value,
        emailTutor: document.getElementById("emailTutor").value,
        telefoneTutor: document.getElementById("telefoneTutor").value,
        nomePet: document.getElementById("nomePet").value,
        portePet: document.getElementById("portePet").value,
        servicoPet: document.getElementById("servicoPet").value
    };

    const camposObrigatorios = [
        dados.nomeTutor,
        dados.emailTutor,
        dados.telefoneTutor,
        dados.nomePet,
        dados.portePet,
        dados.servicoPet
    ];

    if (camposObrigatorios.some(campoVazio)) {
        mostrarMensagem("Preencha todos os campos obrigatórios antes de enviar.", "erro");
        return;
    }

    if (!emailValido(dados.emailTutor)) {
        mostrarMensagem("Informe um e-mail válido para receber a confirmação.", "erro");
        return;
    }

    if (!telefoneValido(dados.telefoneTutor)) {
        mostrarMensagem("Informe um telefone com DDD para contato.", "erro");
        return;
    }

    mostrarMensagem(
        `Obrigado, ${dados.nomeTutor}! Recebemos o pedido de ${dados.servicoPet} para ${dados.nomePet}. Entraremos em contato em breve.`
    );

    formulario.reset();
});
