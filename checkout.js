const contenedorCheckout =
    document.getElementById("checkout");



let carrito =
    JSON.parse(localStorage.getItem("carrito")) || [];



let usuario =
    JSON.parse(localStorage.getItem("usuario")) || {};



if (carrito.length === 0) {


    contenedorCheckout.innerHTML = `

        <h2>
            Tu carrito está vacío
        </h2>


        <p>
            Agrega productos al carrito antes de realizar una compra.
        </p>


        <button onclick="window.location.href='index.html'">
            Volver a productos
        </button>

    `;

}
else {


    let total = 0;

    let cantidadProductos = 0;



    let productosHTML = "";



    carrito.forEach(producto => {


        let precioFinal = producto.precio;



        if (producto.descuento > 0) {

            precioFinal =
                producto.precio -
                (producto.precio *
                producto.descuento / 100);

        }



        let subtotal =
            precioFinal * producto.cantidad;



        total += subtotal;


        cantidadProductos += producto.cantidad;



        productosHTML += `

            <div class="producto-checkout">

                <h3>
                    ${producto.nombre}
                </h3>


                <p>
                    Cantidad: ${producto.cantidad}
                </p>


                <p>
                    Subtotal:
                    L ${subtotal.toLocaleString()}
                </p>

            </div>

        `;

    });



    contenedorCheckout.innerHTML = `

        <div class="datos-compra">

            <h2>
                Datos del cliente
            </h2>


            <p>
                <strong>Nombre:</strong>
                ${usuario.nombre || "No registrado"}
            </p>


            <p>
                <strong>Correo:</strong>
                ${usuario.correo || "No registrado"}
            </p>


            <p>
                <strong>Teléfono:</strong>
                ${usuario.telefono || "No registrado"}
            </p>

        </div>



        <div class="resumen-compra">

            <h2>
                Resumen de compra
            </h2>


            ${productosHTML}


            <hr>


            <p>
                Productos:
                ${cantidadProductos}
            </p>


            <h2>
                Total:
                L ${total.toLocaleString()}
            </h2>


            <button onclick="confirmarCompra()">
                Confirmar compra
            </button>


            <button onclick="window.location.href='carrito.html'">
                Volver al carrito
            </button>

        </div>

    `;

}



function confirmarCompra() {


    alert(
        "¡Compra realizada correctamente! Gracias por comprar en CyberNova."
    );


    localStorage.removeItem("carrito");


    window.location.href = "index.html";

}