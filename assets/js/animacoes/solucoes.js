import { animarElemento } from "./animacao.js";

// Seção Nossas Soluções
const nossasSolucoes = document.querySelector("#nossas-solucoes");
const nossasSolucoesEsquerdo = nossasSolucoes.querySelector(".container .esquerdo");
const nossasSolucoesDireito = nossasSolucoes.querySelector(".container .direito");

// Seção Soluções
const solucoes = document.querySelector("#solucoes");
// Seleciona apenas <p> que não estão dentro de solução
const solucoesTodosParagrafos = solucoes.querySelectorAll(".container p");
const solucoesParagrafos = Array.from(solucoesTodosParagrafos).filter(p => !p.closest(".solucao"));
// Seleciona apenas <a> que não estão dentro de solução
const solucoesTodosLinks = solucoes.querySelectorAll(".container a");
const solucoesLinks = Array.from(solucoesTodosLinks).filter(a => !a.closest(".solucao"));
// Seleciona os cards de solução
const solucoesCards = solucoes.querySelectorAll(".container #lista-solucoes .solucao");

// Observador da seção Nossas Soluções
const observadorNossasSolucoes = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animarElemento(nossasSolucoesEsquerdo, "animate__fadeInLeft");
            animarElemento(nossasSolucoesDireito, "animate__fadeInRight");
            observadorNossasSolucoes.unobserve(nossasSolucoes);
        }
    });
}, {
    threshold: 0.1
});

// Observador da seção Soluções
const observadorSolucoes = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Anima os cards
            solucoesCards.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", index * 125);
            });

            // Anima os parágrafos e links que não estão dentro de solucao
            const textoSolucoes = [...solucoesParagrafos, ...solucoesLinks];
            textoSolucoes.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", (solucoesCards.length * 125) + 355);
            });

            observadorSolucoes.unobserve(solucoes);
        }
    });
}, {
    threshold: 0.1
});

// Inicia observadores das seções
observadorNossasSolucoes.observe(nossasSolucoes);
observadorSolucoes.observe(solucoes);