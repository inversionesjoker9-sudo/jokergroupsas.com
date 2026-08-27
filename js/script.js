/*==========================================
JOKERS GROUP SAS
JavaScript
==========================================*/

// Navbar cambia de color al hacer scroll

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// Animación al aparecer las secciones

const elementos = document.querySelectorAll(

".servicio-card, .card-sede, .valor-card, .contacto-info, .imagen-nosotros"

);

const aparecer = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";

            entrada.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";

    elemento.style.transform = "translateY(50px)";

    elemento.style.transition = "all .8s ease";

    aparecer.observe(elemento);

});


// Contadores

const numeros = document.querySelectorAll(".estadisticas h2");

const iniciarContador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            const numero = entrada.target;

            const texto = numero.innerText;

            if (texto.includes("%") || texto.includes("+") || texto.includes("/")) {

                return;

            }

            let contador = 0;

            const objetivo = parseInt(texto);

            const velocidad = objetivo / 80;

            const intervalo = setInterval(() => {

                contador += velocidad;

                if (contador >= objetivo) {

                    numero.innerText = objetivo;

                    clearInterval(intervalo);

                } else {

                    numero.innerText = Math.floor(contador);

                }

            }, 20);

        }

    });

});

numeros.forEach((n) => {

    iniciarContador.observe(n);

});


// Scroll suave del menú

document.querySelectorAll('a[href^="#"]').forEach((enlace) => {

    enlace.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// Resaltar menú activo

const secciones = document.querySelectorAll("section");

const enlaces = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let actual = "";

    secciones.forEach((seccion) => {

        const top = seccion.offsetTop - 150;

        const alto = seccion.clientHeight;

        if (scrollY >= top && scrollY < top + alto) {

            actual = seccion.getAttribute("id");

        }

    });

    enlaces.forEach((link) => {

        link.classList.remove("activo");

        if (link.getAttribute("href") === "#" + actual) {

            link.classList.add("activo");

        }

    });

});


// Botón volver arriba

const volver = document.createElement("div");

volver.innerHTML = '<i class="fas fa-chevron-up"></i>';

volver.className = "volver-arriba";

document.body.appendChild(volver);

volver.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        volver.style.opacity = "1";

        volver.style.visibility = "visible";

    } else {

        volver.style.opacity = "0";

        volver.style.visibility = "hidden";

    }

});


// Año automático en el footer

const year = new Date().getFullYear();

const copy = document.querySelector(".copy");

if (copy) {

    copy.innerHTML = `© ${year} JOKERS GROUP SAS | Todos los derechos reservados.`;

}

console.log("JOKERS GROUP SAS cargado correctamente.");x