let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];



function esFavorito(id) {

    return favoritos.includes(id);

}



function cambiarFavorito(id) {

    if (esFavorito(id)) {

        favoritos = favoritos.filter(favoritoId => favoritoId !== id);

    }
    else {

        favoritos.push(id);

    }


    localStorage.setItem("favoritos", JSON.stringify(favoritos));


    actualizarBotonesFavoritos();

}



function actualizarBotonesFavoritos() {

    const botones = document.querySelectorAll(".boton-favorito");


    botones.forEach(boton => {

        const id = Number(boton.dataset.id);


        if (esFavorito(id)) {

            boton.textContent = "♥";

        }
        else {

            boton.textContent = "♡";

        }

    });

}