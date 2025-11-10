import { animarElemento } from "./animacao.js";

// Seção Nossa História
const nossaHistoria = document.querySelector("#nossa-historia");
const nossaHistoriaEsquerdo = nossaHistoria.querySelector(".container .esquerdo");
const nossaHistoriaDireito = nossaHistoria.querySelector(".container .direito");

// Seção Expertise
const expertise = document.querySelector("#expertise");
const expertiseEsquerdo = expertise.querySelector(".container .esquerdo");
const expertiseDireito = expertise.querySelector(".container .direito");

// Seção Onde Estamos
const ondeEstamos = document.querySelector("#onde-estamos");
const ondeEstamosTitulos = ondeEstamos.querySelectorAll(".container h2");
// Seleciona apenas <p> que não estão dentro de unidade de negocio
const ondeEstamosTodosParagrafos = ondeEstamos.querySelectorAll(".container p");
const ondeEstamosParagrafos = Array.from(ondeEstamosTodosParagrafos).filter(p => !p.closest(".unidade-negocio"));
// Unidades de negócio
const ondeEstamosUnidadesDeNegocio = ondeEstamos.querySelectorAll(".container #lista-unidades-negocio .unidade-negocio");

// Observador da seção Nossa História
const observadorNossaHistoria = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animarElemento(nossaHistoriaEsquerdo, "animate__fadeInLeft");
            animarElemento(nossaHistoriaDireito, "animate__fadeInRight");
            observadorNossaHistoria.unobserve(nossaHistoria);
        }
    });
}, {
    threshold: 0.1
});

// Observador da seção Expertise
const observadorExpertise = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animarElemento(expertiseEsquerdo, "animate__fadeInLeft");
            animarElemento(expertiseDireito, "animate__fadeInRight");
            observadorExpertise.unobserve(expertise);
        }
    });
}, {
    threshold: 0.1
});

// Observador da seção Onde Estamos
const observadorOndeEstamos = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Anima títulos e parágrafos
            const textoOndeEstamos = [...ondeEstamosTitulos, ...ondeEstamosParagrafos];
            textoOndeEstamos.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", index * 125);
            });

            // Anima unidades de negócio
            ondeEstamosUnidadesDeNegocio.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", 125 + index * 125);
            });

            observadorOndeEstamos.unobserve(ondeEstamos);
        }
    });
}, {
    threshold: 0
});

// Inicia observadores das seções
observadorNossaHistoria.observe(nossaHistoria);
observadorExpertise.observe(expertise);
observadorOndeEstamos.observe(ondeEstamos);