const tipoSelect = document.getElementById("tipo");
const catViaje = document.getElementById("categoriaViaje");
const catEvento = document.getElementById("categoriaEvento");
const form = document.getElementById("formPublicar");

tipoSelect.addEventListener("change", () => {
    catViaje.style.display = tipoSelect.value === "viaje" ? "block" : "none";
    catEvento.style.display = tipoSelect.value === "evento" ? "block" : "none";
});

function crearTarjeta(publicacion) {
    const div = document.createElement("div");
    div.classList.add("product-1");
    div.innerHTML = `
        <img src="${publicacion.imagen}" alt="${publicacion.nombre}">
        <div class="product-txt">
            <h3>${publicacion.nombre} (${publicacion.categoria})</h3>
            <div class="price">
                <p>$${publicacion.precio}</p>
                <a href="#" class="btn-2">Comprar</a>
            </div>
        </div>
    `;
    publicacionesContainer.appendChild(div);
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const tipo = document.getElementById("tipo").value;
    const nombre = document.getElementById("nombre").value;
    const imagen = document.getElementById("imagen").value;
    const precio = document.getElementById("precio").value;
    const tipoViaje = document.getElementById("tipoViaje").value;
    const tipoEvento = document.getElementById("tipoEvento").value;

    if (!tipo) return alert("Selecciona si es viaje o evento");

    const nuevaPublicacion = {
        nombre,
        imagen,
        precio,
        categoria: tipo === "viaje" ? tipoViaje : tipoEvento
    };

    const key = tipo === "viaje" ? "viajespublicados" : "eventospublicados";
    const publicaciones = JSON.parse(localStorage.getItem(key)) || [];
    publicaciones.push(nuevaPublicacion);
    localStorage.setItem(key, JSON.stringify(publicaciones));

    crearTarjeta(nuevaPublicacion);

    alert(`Tu ${tipo} fue publicado correctamente ✅`);
    form.reset();
    catViaje.style.display = "none";
    catEvento.style.display = "none";
});
