// 1. Cambiar entre tema claro y oscuro.
const botonTema = document.getElementById("botonTema");

botonTema.addEventListener("click", function () {
    const temaOscuro = document.body.classList.toggle("oscuro");
    botonTema.textContent = temaOscuro
        ? "Activar tema claro"
        : "Activar tema oscuro";
    botonTema.setAttribute("aria-pressed", String(temaOscuro));
});

// 2. Mostrar un saludo según la hora del dispositivo.
const botonSaludo = document.getElementById("botonSaludo");
const saludo = document.getElementById("saludo");

botonSaludo.addEventListener("click", function () {
    const hora = new Date().getHours();
    let mensaje;

    if (hora < 12) {
        mensaje = "¡Buenos días!";
    } else if (hora < 19) {
        mensaje = "¡Buenas tardes!";
    } else {
        mensaje = "¡Buenas noches!";
    }

    saludo.textContent = mensaje + " Bienvenido a mi página web.";
});

// 3. Agregar materias y actualizar el contador.
const formulario = document.getElementById("formularioMateria");
const entrada = document.getElementById("nuevaMateria");
const lista = document.getElementById("listaMaterias");
const contador = document.getElementById("contador");
const mensajeMateria = document.getElementById("mensajeMateria");

formulario.addEventListener("submit", function (evento) {
    // Evita que el formulario recargue la página.
    evento.preventDefault();

    const materia = entrada.value.trim();

    if (materia === "") {
        mensajeMateria.textContent = "Escribe el nombre de una materia.";
        entrada.focus();
        return;
    }

    // Compara sin distinguir mayúsculas y minúsculas.
    const materiasActuales = Array.from(lista.children);
    const yaExiste = materiasActuales.some(function (elemento) {
        return elemento.textContent.toLocaleLowerCase("es")
            === materia.toLocaleLowerCase("es");
    });

    if (yaExiste) {
        mensajeMateria.textContent = "Esa materia ya está en la lista.";
        entrada.focus();
        return;
    }

    const nuevaMateria = document.createElement("li");

    // Inserta el nombre como texto.
    nuevaMateria.textContent = materia;
    lista.appendChild(nuevaMateria);

    contador.textContent = lista.children.length;
    mensajeMateria.textContent = "Materia agregada correctamente.";

    formulario.reset();
    entrada.focus();
});