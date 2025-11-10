import { animarElemento } from "./animacao.js";

// Seção Contato
const contato = document.querySelector("#contato");
// Seleciona os <h2>
const contatoTitulo = contato.querySelectorAll(".container h2");
// Seleciona os <p>
const contatoParagrafos = contato.querySelectorAll(".container p");
// Seleciona o <form>
const contatoFormulario = contato.querySelector(".container #formulario-contato");

// Observador da seção Contato
const observadorContato = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            // Anima os títulos
            contatoTitulo.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", index * 125);
            });

            // Anima os parágrafos
            contatoParagrafos.forEach((elemento, index) => {
                animarElemento(elemento, "animate__fadeInUp", (contatoTitulo.length * 125) + index * 125);
            });

            // Anima o formulário de contato
            animarElemento(contatoFormulario, "animate__fadeInUp", 250);

            observadorContato.unobserve(contato);
        }
    });
}, {
    threshold: 0.1
});

// Inicia observador da seção
observadorContato.observe(contato);