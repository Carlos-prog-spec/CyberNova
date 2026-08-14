const buscador = document.getElementById("buscador-productos");

const botonBuscar = document.getElementById("boton-buscar");



function buscarProductos() {


    const texto = buscador.value.toLowerCase().trim();



    let productosFiltrados = productos;



    if (categoriaActual !== "") {

        productosFiltrados = productosFiltrados.filter(producto =>
            producto.categoria === categoriaActual
        );

    }



    if (texto !== "") {

        productosFiltrados = productosFiltrados.filter(producto =>

            producto.nombre.toLowerCase().includes(texto) ||

            producto.categoria.toLowerCase().includes(texto) ||

            producto.descripcion.toLowerCase().includes(texto)

        );

    }



    mostrarProductos(productosFiltrados);



    if (categoriaActual !== "") {

        document.querySelector(".seccion h2").textContent =
            categoriaActual;

    }

}



buscador.addEventListener("input", buscarProductos);


botonBuscar.addEventListener("click", buscarProductos);