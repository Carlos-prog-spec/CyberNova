const nombreUsuario =
    document.getElementById("nombre-usuario");

const correoUsuario =
    document.getElementById("correo-usuario");

const telefonoUsuario =
    document.getElementById("telefono-usuario");

const mensajeUsuario =
    document.getElementById("mensaje-usuario");



const datosUsuario =
    JSON.parse(localStorage.getItem("usuario")) || {};



if (datosUsuario.nombre) {

    nombreUsuario.value =
        datosUsuario.nombre;

}


if (datosUsuario.correo) {

    correoUsuario.value =
        datosUsuario.correo;

}


if (datosUsuario.telefono) {

    telefonoUsuario.value =
        datosUsuario.telefono;

}



function guardarUsuario() {


    const usuario = {

        nombre: nombreUsuario.value.trim(),

        correo: correoUsuario.value.trim(),

        telefono: telefonoUsuario.value.trim()

    };



    if (
        usuario.nombre === "" ||
        usuario.correo === "" ||
        usuario.telefono === ""
    ) {

        mensajeUsuario.textContent =
            "Por favor, completa todos los campos.";

        return;

    }



    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );



    mensajeUsuario.textContent =
        "Información guardada correctamente. ✓";

}