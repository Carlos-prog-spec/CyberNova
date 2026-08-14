const contenedorFavoritos =
    document.getElementById("contenedor-favoritos");


let favoritosGuardados =
    JSON.parse(localStorage.getItem("favoritos")) || [];



const productosFavoritos = productos.filter(producto =>
    favoritosGuardados.includes(producto.id)
);



if (productosFavoritos.length === 0) {


    contenedorFavoritos.innerHTML = `

        <p>
            No tienes productos favoritos todavía.
        </p>

    `;

}
else {


    productosFavoritos.forEach(producto => {


        const tarjeta = document.createElement("div");

        tarjeta.classList.add("producto");



        let precioHTML = `

            <p class="precio">
                L ${producto.precio.toLocaleString()}
            </p>

        `;



        if (producto.descuento > 0) {


            let precioFinal =
                producto.precio -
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
                onclick="quitarFavorito(${producto.id})"
                title="Quitar de favoritos"
            >
                ♥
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


        contenedorFavoritos.appendChild(tarjeta);

    });

}



function quitarFavorito(id) {

    favoritosGuardados =
        favoritosGuardados.filter(favoritoId =>
            favoritoId !== id
        );


    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritosGuardados)
    );


    const tarjeta =
        document.querySelector(
            `.boton-favorito[data-id="${id}"]`
        )?.closest(".producto");


    if (tarjeta) {

        tarjeta.remove();

    }


    if (favoritosGuardados.length === 0) {

        contenedorFavoritos.innerHTML = `

            <div class="sin-favoritos">

                <div class="icono-sin-favoritos">
                    ♡
                </div>

                <h3>
                    No tienes productos favoritos
                </h3>

                <p>
                    Guarda tus productos favoritos para encontrarlos fácilmente aquí.
                </p>

                <button
                    onclick="window.location.href='index.html'"
                >
                    Explorar productos
                </button>

            </div>

        `;

    }

}



function verProducto(id) {

    window.location.href =
        `detalle.html?id=${id}`;

}