
/* =================================
   ECO PC - FUNCIONES JAVASCRIPT
================================= */

// MENÚ RESPONSIVE

function toggleMenu() {
    const menu = document.getElementById("menu");

    if (menu) {
        menu.classList.toggle("abierto");
    }
}

// CERRAR MENÚ AL SELECCIONAR UNA PÁGINA

document.querySelectorAll(".menu a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        document.getElementById("menu")?.classList.remove("abierto");
    });
});


// BOTONES DE COTIZACIÓN

function cotizar(producto) {

    const mensaje = "Hola, deseo información y una cotización sobre: " + producto;

    const telefono = "593999999999";

    const url = "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");
}


// BOTONES DE COMPRA

function comprar(producto) {

    const confirmar = confirm(
        "¿Deseas solicitar la compra de " + producto + "?"
    );

    if (confirmar) {
        alert(
            "¡Excelente elección! Ahora puedes solicitar tu cotización por WhatsApp."
        );

        cotizar(producto);
    }
}


// FORMULARIO DE CONTACTO

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formContacto");

    if (formulario) {

        formulario.addEventListener("submit", function (e) {

            e.preventDefault();

            if (!formulario.checkValidity()) {
                formulario.reportValidity();
                return;
            }

            const nombre =
                document.getElementById("nombre").value.trim();

            const correo =
                document.getElementById("correo").value.trim();

            const telefono =
                document.getElementById("telefono").value.trim();

            const asunto =
                document.getElementById("asunto").value;

            const mensaje =
                document.getElementById("mensaje").value.trim();

            const resultado =
                document.getElementById("resultado");

            const correoValido =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

            if (!correoValido) {
                alert("Por favor, ingresa un correo electrónico válido.");
                return;
            }

            if (!/^[0-9+\s()-]{7,20}$/.test(telefono)) {
                alert("Ingresa un número de teléfono válido.");
                return;
            }

            resultado.innerHTML =
                "¡Gracias, " + nombre +
                "! Tu solicitud ha sido registrada correctamente. " +
                "Nos pondremos en contacto contigo.";

            resultado.classList.add("visible");

            // Preparar mensaje para WhatsApp

            const texto =
                "SOLICITUD ECO PC\n\n" +
                "Nombre: " + nombre + "\n" +
                "Correo: " + correo + "\n" +
                "Teléfono: " + telefono + "\n" +
                "Asunto: " + asunto + "\n" +
                "Mensaje: " + mensaje;

            const numero = "593999999999";

            const url =
                "https://wa.me/" + numero +
                "?text=" + encodeURIComponent(texto);

            // Abrir WhatsApp con la información

            window.open(url, "_blank");

            formulario.reset();

        });
    }

});


// GALERÍA DE IMÁGENES

function ampliarImagen(imagen) {

    const visor = document.getElementById("visorImagen");

    const imagenGrande = document.getElementById("imagenGrande");

    if (visor && imagenGrande) {
        imagenGrande.src = imagen.src;
        visor.style.display = "flex";
    }
}

function cerrarGaleria() {

    const visor = document.getElementById("visorImagen");

    if (visor) {
        visor.style.display = "none";
    }
}


// MENSAJE DE PROMOCIONES

function mostrarPromocion(nombre) {

    alert(
        "¡Promoción seleccionada!\n\n" +
        nombre +
        "\n\nComunícate con ECO PC para solicitar tu descuento."
    );
}


// BOTONES DE PAQUETES

function seleccionarPaquete(paquete) {

    alert(
        "Has seleccionado el paquete " + paquete +
        ". Solicita tu cotización con ECO PC."
    );

    cotizar("Paquete " + paquete);
}


// AÑO AUTOMÁTICO EN EL FOOTER

document.addEventListener("DOMContentLoaded", () => {

    const anio = document.getElementById("anio");

    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

});
// GALERÍA DE IMÁGENES

function ampliarImagen(imagen) {

    const visor = document.getElementById("visorImagen");

    const imagenGrande = document.getElementById("imagenGrande");

    if (visor && imagenGrande) {
        imagenGrande.src = imagen.src;
        visor.style.display = "flex";
    }
}

function cerrarGaleria() {

    const visor = document.getElementById("visorImagen");

    if (visor) {
        visor.style.display = "none";
    }
}