// Função para adicionar animação no elemento
export function animarElemento(elemento, classe, delay = 0) {
    setTimeout(() => {
        elemento.style.visibility = "visible";
        elemento.classList.add("animate__animated", classe);
        elemento.style.opacity = 1;
        
        // Remove a classe após terminar a animação
        elemento.addEventListener("animationend", () => {
            elemento.classList.remove("animate__animated", classe);
        }, {
            once: true
        });
    }, delay);
}

// Função para adicionar animação de número aumentando
export function animarNumeroAumentando(elemento, valorFinal, duracao = 1500) {
    let inicioAnimacao = null;

    function atualizarNumero(tempoAtual) {
        if (!inicioAnimacao) inicioAnimacao = tempoAtual;

        const progresso = Math.min((tempoAtual - inicioAnimacao) / duracao, 1);
        const valorAtual = Math.floor(progresso * valorFinal);

        elemento.textContent = valorAtual;

        if (progresso < 1) {
            requestAnimationFrame(atualizarNumero);
        }
    }

    requestAnimationFrame(atualizarNumero);
}