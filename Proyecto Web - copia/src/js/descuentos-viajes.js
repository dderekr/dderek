// Traer los descuentos guardados por el admin
const descuentos = JSON.parse(localStorage.getItem("descuentosActivos")) || [];

// Todas las tarjetas de viajes
document.querySelectorAll(".product-1").forEach(card => {
    
    const nombreCard = card.dataset.nombre; 
    const precioOriginal = parseFloat(card.dataset.precio.replace("$", "").replace(",", ""));

    const descuento = descuentos.find(d => d.nombre.toLowerCase() === nombreCard.toLowerCase());

    if (descuento) {

        const porcentaje = descuento.porcentaje;
        const precioFinal = precioOriginal - (precioOriginal * (porcentaje / 100));

        let etiqueta = card.querySelector(".precio-descuento");

        if (!etiqueta) {
            etiqueta = document.createElement("p");
            etiqueta.classList.add("precio-descuento");

            // INSERTAR ABAJO DEL PRECIO
            card.querySelector(".product-txt").appendChild(etiqueta);
        }

        etiqueta.textContent = `🔥 ${porcentaje}% de descuento → $${precioFinal.toFixed(2)}`;
        etiqueta.style.color = "red";
        etiqueta.style.fontWeight = "bold";
        etiqueta.style.marginTop = "5px";
    }

});


