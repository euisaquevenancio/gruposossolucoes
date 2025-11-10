// Quando o formulário é enviado
document.getElementById("formulario-contato").addEventListener("submit", function (e) {
    e.preventDefault();

    // Captura os campos
    const inputNome = document.getElementById("input-nome");
    const inputEmpresa = document.getElementById("input-empresa");
    const inputEmail = document.getElementById("input-email");
    const inputAssunto = document.getElementById("input-assunto");
    const inputUnidade = document.getElementById("input-unidade");
    const textareaMensagem = document.getElementById("textarea-mensagem");

    // Início do link WhatsApp
    let comecoLinkConversa = "https://wa.me/554736521934?text=";
    // Adicionando valores dos campos no link
    let textoLinkConversa = "*Nome completo:* " + inputNome.value.trim() + "\n"
        + "*Empresa:* " + inputEmpresa.value.trim() + "\n"
        + "*E-mail:* " + inputEmail.value.trim() + "\n"
        + "*Assunto:* " + inputAssunto.value.trim() + "\n"
        + "*Unidade:* " + inputUnidade.value.trim() + "\n"
        + "*Mensagem:* " + textareaMensagem.value.trim();

    // Link completo
    let linkConversa = comecoLinkConversa + encodeURIComponent(textoLinkConversa);
    // Abrindo o link em outra aba
    window.open(linkConversa, "_blank");
});