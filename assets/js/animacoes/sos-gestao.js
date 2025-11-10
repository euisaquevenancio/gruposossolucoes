import { animarElemento } from "./animacao.js";

// Seção Nosso Diferencial
const nossoDiferencial = document.querySelector("#nosso-diferencial");
const nossoDiferencialEsquerdo = nossoDiferencial.querySelector(".container .esquerdo");
const nossoDiferencialDireito = nossoDiferencial.querySelector(".container .direito");

// Seção SOS Gestão Principais Funcionalidades
const sosGestaoPF = document.querySelector("#sos-gestao-principais-funcionalidades");
// Seção SOS Gestão Benefícios
const sosGestaoB = document.querySelector("#sos-gestao-beneficios");
// Principais funcionalidades
const sosGestaoPrincipaisFuncionalidades = sosGestaoPF.querySelectorAll(".container #lista-principais-funcionalidades .funcionalidade");
// Benefícios
const sosGestaoBeneficios = sosGestaoB.querySelectorAll(".container #lista-beneficios .beneficio");
// Seleciona apenas <p> que não estão dentro de benefício
const sosGestaoBTodosParagrafos = sosGestaoB.querySelectorAll(".container p");
const sosGestaoBParagrafos = Array.from(sosGestaoBTodosParagrafos).filter(p => !p.closest(".beneficio"));
// Seleciona todos os links
const sosGestaoLinks = sosGestaoB.querySelectorAll(".container a");

// Observador da seção Nosso Diferencial
const observadorNossoDiferencial = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animarElemento(nossoDiferencialEsquerdo, "animate__fadeInLeft");
            animarElemento(nossoDiferencialDireito, "animate__fadeInRight");
            observadorNossoDiferencial.unobserve(nossoDiferencial);
        }
    });
}, {
    threshold: 0.1
});

// Observador da seção SOS Gestão Principais Funcionalidades
const observadorSosGestaoPF = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Anima as principais funcionalidades
            sosGestaoPrincipaisFuncionalidades.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", index * 125);
            });

            observadorSosGestaoPF.unobserve(sosGestaoPF);
        }
    });
}, {
    threshold: 0.1
});

// Observador da seção SOS Gestão Benefícios
const observadorSosGestaoB = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            // Anima os benefícios
            sosGestaoBeneficios.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", index * 125);
            });

            // Anima os parágrafos e os links fora de benefício
            const textoSosGestao = [...sosGestaoBParagrafos, ...sosGestaoLinks];
            textoSosGestao.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", (sosGestaoBeneficios.length * 125) + 355 + index * 125);
            });

            observadorSosGestaoB.unobserve(sosGestaoB);
        }
    });
}, {
    threshold: 0.1
});

// Inicia observadores das seções
observadorNossoDiferencial.observe(nossoDiferencial);
observadorSosGestaoPF.observe(sosGestaoPF);
observadorSosGestaoB.observe(sosGestaoB);