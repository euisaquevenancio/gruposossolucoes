import { animarElemento, animarNumeroAumentando } from "./animacao.js";

// Seção Banner
const banner = document.querySelector("#banner");
const bannerEsquerdo = document.querySelector("#banner .container .esquerdo");
const bannerDireito = document.querySelector("#banner .container .direito");

// Seção SOS Gestão
const sosGestao = document.querySelector("#sos-gestao");
const sosGestaoEsquerdo = document.querySelector("#sos-gestao .container .esquerdo");
const sosGestaoDireito = document.querySelector("#sos-gestao .container .direito");

// Seção Soluções
const solucoes = document.querySelector("#solucoes");
const elementosSolucoes = solucoes.querySelectorAll(".container #lista-solucoes .col, .container p, .container a");

// Seção Sobre
const sobre = document.querySelector("#sobre");
const sobreEsquerdo = document.querySelector("#sobre .container .esquerdo");
const sobreDireitoCards = sobre.querySelectorAll("#sobre .container .direito .card");

// Seção Contato
const contato = document.querySelector("#contato");
const formularioContato = document.querySelector("#contato .container #formulario-contato");

// Observador dos elementos da página
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;

            // Seção Banner
            if (target.id === "banner") {
                animarElemento(bannerEsquerdo, "animate__fadeInLeft");
                animarElemento(bannerDireito, "animate__fadeInRight");
                observador.unobserve(banner);
            }

            // Seção SOS Gestão
            if (target.id === "sos-gestao") {
                animarElemento(sosGestaoEsquerdo, "animate__fadeInLeft");
                animarElemento(sosGestaoDireito, "animate__fadeInRight");
                observador.unobserve(sosGestao);
            }

            // Seção Soluções
            if (target.id === "solucoes") {
                elementosSolucoes.forEach((elemento, index) => {
                    animarElemento(elemento, "animate__fadeInUp", index * 100);
                });
                observador.unobserve(solucoes);
            }

            // Seção Sobre
            if (target.id === "sobre") {
                animarElemento(sobreEsquerdo, "animate__fadeInLeft");

                sobreDireitoCards.forEach((card, index) => {
                    animarElemento(card, "animate__fadeInUp", index * 125);

                    // Animando números dentro do card
                    const b = card.querySelector("header b");
                    if (b) {
                        const valorFinal = parseInt(b.textContent);
                        // Resetando o número para 0
                        b.textContent = "0";
                        setTimeout(() => {
                            animarNumeroAumentando(b, valorFinal, 1500);
                        }, index * 125);
                    }
                });

                observador.unobserve(sobre);
            }

            // Seção Contato
            if (target.id === "contato") {
                animarElemento(formularioContato, "animate__fadeIn", 125);
                observador.unobserve(contato);
            }
        }
    });
}, {
    threshold: 0
});

// Iniciando observador em todas as seções
observador.observe(banner);
observador.observe(sosGestao);
observador.observe(solucoes);
observador.observe(sobre);
observador.observe(contato);