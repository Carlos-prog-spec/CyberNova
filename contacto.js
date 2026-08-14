function enviarMensaje() {


    const nombre =
        document.getElementById("nombre-contacto").value.trim();


    const correo =
        document.getElementById("correo-contacto").value.trim();


    const asunto =
        document.getElementById("asunto-contacto").value.trim();


    const mensaje =
        document.getElementById("mensaje-contacto").value.trim();


    const respuesta =
        document.getElementById("respuesta-contacto");



    if (
        nombre === "" ||
        correo === "" ||
        asunto === "" ||
        mensaje === ""
    ) {

        respuesta.textContent =
            "Por favor, completa todos los campos.";

        return;

    }



    const formatoCorreo =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



    if (!formatoCorreo.test(correo)) {

        respuesta.textContent =
            "Por favor, introduce un correo electrónico válido.";

        return;

    }



    respuesta.textContent =
        "¡Mensaje enviado correctamente! ✓";



    document.getElementById("nombre-contacto").value = "";

    document.getElementById("correo-contacto").value = "";

    document.getElementById("asunto-contacto").value = "";

    document.getElementById("mensaje-contacto").value = "";

}