const contenedorProductos = document.getElementById("contenedor-productos");


function mostrarProductos(listaProductos) {

    contenedorProductos.innerHTML = "";


    listaProductos.forEach(producto => {


        const tarjeta = document.createElement("div");

        tarjeta.classList.add("producto");


        let precioHTML = `

            <p class="precio">
                L ${producto.precio.toLocaleString()}
            </p>

        `;


        if (producto.descuento > 0) {

            let precioFinal = producto.precio -
            (producto.precio * producto.descuento / 100);


            precioHTML = `

                <p class="precio-anterior">
                    L ${producto.precio.toLocaleString()}
                </p>


                <p class="descuento">
                    ${producto.descuento}% de descuento
                </p>


                <p class="precio">
                    L ${precioFinal.toLocaleString()}
                </p>

            `;

        }


        tarjeta.innerHTML = `

            <div class="imagen-producto">

                <img
                    src="imagenes/${producto.imagen}"
                    alt="${producto.nombre}"
                >

            </div>


            <button
                class="boton-favorito"
                data-id="${producto.id}"
                onclick="cambiarFavorito(${producto.id})"
                title="Agregar a favoritos"
            >
                ${esFavorito(producto.id) ? "♥" : "♡"}
            </button>


            <div class="informacion-producto">

                <h3>
                    ${producto.nombre}
                </h3>


                <p class="categoria-producto">
                    ${producto.categoria}
                </p>


                ${precioHTML}


                <p class="descripcion-producto">
                    ${producto.descripcion}
                </p>


                <button
                    class="boton-ver-producto"
                    onclick="verProducto(${producto.id})"
                >
                    Ver producto
                </button>

            </div>

        `;


        contenedorProductos.appendChild(tarjeta);

    });


    if (listaProductos.length === 0) {

    contenedorProductos.innerHTML = `

        <div class="sin-resultados">

            <div class="icono-sin-resultados">
                🔍
            </div>

            <h3>
                No encontramos lo que buscas
            </h3>

            <p>
                No hay productos que coincidan con tu búsqueda.
            </p>

            <button
                onclick="mostrarTodosLosProductos()"
            >
                Ver todos los productos
            </button>

        </div>

    `;

}

}



mostrarProductos(productos);



function verProducto(id) {

    window.location.href = `detalle.html?id=${id}`;

}



let categoriaActual = "";


function filtrarCategoria(categoria) {

    categoriaActual = categoria;


    const productosFiltrados = productos.filter(producto =>
        producto.categoria === categoria
    );


    mostrarProductos(productosFiltrados);


    document.getElementById("titulo-productos").textContent =
        categoria;


    const nuevaURL =
        `index.html?categoria=${encodeURIComponent(categoria)}`;


    window.history.pushState(
        {},
        "",
        nuevaURL
    );


    document.getElementById("productos").scrollIntoView({
        behavior: "smooth"
    });

}



function mostrarTodosLosProductos() {

    categoriaActual = "";


    document.getElementById("buscador-productos").value = "";


    mostrarProductos(productos);


    document.getElementById("titulo-productos").textContent =
        "Productos destacados";


    window.history.pushState(
        {},
        "",
        "index.html"
    );


    document.getElementById("productos").scrollIntoView({
        behavior: "smooth"
    });

}



function mostrarOfertas() {

    categoriaActual = "";


    document.getElementById("buscador-productos").value = "";


    const productosEnOferta = productos.filter(producto =>
        producto.descuento > 0
    );


    mostrarProductos(productosEnOferta);


    document.getElementById("titulo-productos").textContent =
        "Ofertas 🔥";

    document.getElementById("productos").scrollIntoView({
        behavior: "smooth"
});

}



const parametros =
    new URLSearchParams(window.location.search);


const filtro =
    parametros.get("filtro");


const textoBusqueda =
    parametros.get("buscar");


const categoriaURL =
    parametros.get("categoria");



if (filtro === "ofertas") {

    mostrarOfertas();

}



if (textoBusqueda) {

    document.getElementById("buscador-productos").value =
        textoBusqueda;


    const productosBuscados =
        productos.filter(producto =>

            producto.nombre
                .toLowerCase()
                .includes(textoBusqueda.toLowerCase())

            ||

            producto.descripcion
                .toLowerCase()
                .includes(textoBusqueda.toLowerCase())

            ||

            producto.categoria
                .toLowerCase()
                .includes(textoBusqueda.toLowerCase())

        );


    mostrarProductos(productosBuscados);


    document.getElementById("titulo-productos").textContent =
    `Resultados para "${textoBusqueda}"`;

}



if (categoriaURL) {

    filtrarCategoria(categoriaURL);

}