const contenedorDetalle =
    document.getElementById("detalle-producto");



const parametros =
    new URLSearchParams(window.location.search);

const idProducto =
    Number(parametros.get("id"));



const productoEncontrado =
    productos.find(producto => producto.id === idProducto);



if (productoEncontrado) {


    let precioHTML = `

        <p class="precio">
            L ${productoEncontrado.precio.toLocaleString()}
        </p>

    `;



    if (productoEncontrado.descuento > 0) {


        let precioFinal =
            productoEncontrado.precio -
            (productoEncontrado.precio *
            productoEncontrado.descuento / 100);



        precioHTML = `

            <p class="precio-anterior">
                L ${productoEncontrado.precio.toLocaleString()}
            </p>


            <p class="descuento">
                ${productoEncontrado.descuento}% de descuento
            </p>


            <p class="precio">
                L ${precioFinal.toLocaleString()}
            </p>

        `;

    }



    contenedorDetalle.innerHTML = `


        <div class="imagen-detalle">

            <img
                src="imagenes/${productoEncontrado.imagen}"
                alt="${productoEncontrado.nombre}"
            >

        </div>



        <div class="informacion-detalle">


            <h2>
                ${productoEncontrado.nombre}
            </h2>



            <p>
                Categoría: ${productoEncontrado.categoria}
            </p>



            ${precioHTML}



            <div class="descripcion-detalle">

                <h3>
                    Descripción
                </h3>

                <p>
                    ${productoEncontrado.descripcion}
                </p>

            </div>



            <button
                class="boton-favorito"
                id="favorito-detalle"
                data-id="${productoEncontrado.id}"
                onclick="cambiarFavorito(${productoEncontrado.id})"
            >
                ${esFavorito(productoEncontrado.id) ? "♥" : "♡"}
            </button>


            <div class="cantidad-detalle">

                <span>Cantidad:</span>

                <button
                    type="button"
                    onclick="cambiarCantidad(-1)"
                >
                    −
                </button>

                <span id="cantidad-producto">
                    1
                </span>

                <button
                    type="button"
                    onclick="cambiarCantidad(1)"
                >
                    +
                </button>

            </div>


            <button
                class="boton-carrito-detalle"
                onclick="agregarCarrito(${productoEncontrado.id})"
            >
                🛒 Agregar al carrito
            </button>


        </div>


    `;

}
else {


    contenedorDetalle.innerHTML = `

        <h2>
            Producto no encontrado
        </h2>

    `;

}



function agregarCarrito(id) {


    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];



    const producto =
        productos.find(producto => producto.id === id);



    const productoExistente =
        carrito.find(item => item.id === id);



    if (productoExistente) {

        productoExistente.cantidad += cantidadSeleccionada;

    }
    else {

        producto.cantidad = cantidadSeleccionada;

        carrito.push(producto);

    }



    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    alert("Producto agregado al carrito");

}



let cantidadSeleccionada = 1;


function cambiarCantidad(valor) {

    cantidadSeleccionada += valor;


    if (cantidadSeleccionada < 1) {

        cantidadSeleccionada = 1;

    }


    document.getElementById(
        "cantidad-producto"
    ).textContent = cantidadSeleccionada;

}