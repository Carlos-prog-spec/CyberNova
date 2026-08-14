function mostrarCarrito() {

    const contenedorCarrito =
        document.getElementById("carrito");


    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    contenedorCarrito.innerHTML = "";


    if (carrito.length === 0) {

        contenedorCarrito.innerHTML = `

            <h2>
                Tu carrito está vacío
            </h2>

        `;

        return;
    }


    let total = 0;


    carrito.forEach(producto => {


        let precioFinal =
            producto.precio;


        if (producto.descuento > 0) {

            precioFinal =
                producto.precio -
                (producto.precio *
                producto.descuento / 100);

        }


        total +=
            precioFinal *
            producto.cantidad;


        contenedorCarrito.innerHTML += `

            <div class="producto-carrito">


                <img
                    src="imagenes/${producto.imagen}"
                    alt="${producto.nombre}"
                >


                <h3>
                    ${producto.nombre}
                </h3>


                <div class="cantidad">


                    <button
                        type="button"
                        onclick="cambiarCantidad(${producto.id}, -1)"
                    >
                        -
                    </button>


                    <span>
                        ${producto.cantidad}
                    </span>


                    <button
                        type="button"
                        onclick="cambiarCantidad(${producto.id}, 1)"
                    >
                        +
                    </button>


                </div>


                <p>
                    Subtotal: L ${(precioFinal * producto.cantidad).toLocaleString()}
                </p>


                <button
                    type="button"
                    onclick="eliminarProducto(${producto.id})"
                >
                    Eliminar
                </button>


            </div>

        `;

    });


    contenedorCarrito.innerHTML += `

        <div class="resumen-carrito">

            <h2>
                Resumen de compra
            </h2>


            <p>
                Productos:
                ${carrito.reduce(
                    (total, producto) =>
                    total + producto.cantidad,
                    0
                )}
            </p>


            <h3>
                Total: L ${total.toLocaleString()}
            </h3>


            <button
                type="button"
                onclick="window.location.href='checkout.html'"
            >
                Comprar ahora
            </button>

        </div>

    `;

}


mostrarCarrito();



function eliminarProducto(id) {


    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    carrito =
        carrito.filter(
            producto => producto.id !== id
        );


    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    mostrarCarrito();

}



function cambiarCantidad(id, cambio) {


    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    let producto =
        carrito.find(
            item => item.id === id
        );


    if (producto) {


        producto.cantidad += cambio;


        if (producto.cantidad <= 0) {

            carrito =
                carrito.filter(
                    item => item.id !== id
                );

        }

    }


    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    mostrarCarrito();

}