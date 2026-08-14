const campoBusqueda =
    document.querySelector(".buscador input");

const botonBusqueda =
    document.querySelector(".buscador button");



function realizarBusqueda() {

    const texto =
        campoBusqueda.value.trim();


    if (texto === "") {

        return;

    }


    window.location.href =
        `index.html?buscar=${encodeURIComponent(texto)}`;

}



botonBusqueda.addEventListener(
    "click",
    realizarBusqueda
);



campoBusqueda.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            realizarBusqueda();

        }

    }
);