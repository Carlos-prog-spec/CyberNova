const contadorCarrito = document.getElementById("contador-carrito");


function actualizarContador() {


    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


    let cantidadTotal = 0;


    carrito.forEach(producto => {

        cantidadTotal += producto.cantidad;

    });



    if(contadorCarrito){

        contadorCarrito.textContent = cantidadTotal;

    }

}


actualizarContador();