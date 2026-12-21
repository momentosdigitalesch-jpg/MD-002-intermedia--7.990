
const botonAbrir = document.getElementById("abrirMensaje");

const botonVolver = document.getElementById("volverPortada");

const sorpresa = document.getElementById("sorpresa");

botonAbrir.addEventListener("click", function() {

    sorpresa.classList.remove("oculto");

    botonAbrir.style.display = "none";

});

botonVolver.addEventListener("click", function() {

    sorpresa.classList.add("oculto");

    botonAbrir.style.display = "inline-block";

});
