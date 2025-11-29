
//     CONTRASEÑA DEL ADMIN

const PASSWORD = "1234";


//     ELEMENTOS DEL LOGIN

const loginAdmin = document.getElementById("loginAdmin");
const passAdmin = document.getElementById("passAdmin");
const btnEntrarAdmin = document.getElementById("btnEntrarAdmin");
const errorpass = document.getElementById("errorpass");
const panelDescuentos = document.getElementById("panelDescuentos");

// LOGIN DEL ADMIN
btnEntrarAdmin.addEventListener("click", () => {
    if (passAdmin.value.trim() === PASSWORD) {
        loginAdmin.style.display = "none";
        panelDescuentos.style.display = "block";
    } else {
        errorpass.style.display = "block";
    }
});


//     ELEMENTOS PARA GUARDAR DESCUENTOS
const nombreElemento = document.getElementById("nombreElemento");
const descuento = document.getElementById("descuento");
const fechaLimite = document.getElementById("fechaLimite");
const guardarDescuento = document.getElementById("guardarDescuento");
const listaDescuentos = document.getElementById("listaDescuentos");


// GUARDAR DESCUENTO
guardarDescuento.addEventListener("click", () => {
    const nombre = nombreElemento.value.trim();
    const porcentaje = parseInt(descuento.value);
    const fecha = fechaLimite.value;

    if (!nombre || !porcentaje || !fecha) {
        alert("Completa todos los campos");
        return;
    }

    const descuentos = JSON.parse(localStorage.getItem("descuentosActivos")) || [];

    // Guardar nuevo descuento
    descuentos.push({
        nombre,
        porcentaje,
        fecha
    });

    localStorage.setItem("descuentosActivos", JSON.stringify(descuentos));

    mostrarDescuentos();

    alert("Descuento guardado correctamente");
});


//     MOSTRAR DESCUENTOS ACTIVOS
function mostrarDescuentos() {
    const descuentos = JSON.parse(localStorage.getItem("descuentosActivos")) || [];
    listaDescuentos.innerHTML = "";

    descuentos.forEach((d, index) => {
        const div = document.createElement("div");
        div.className = "item-descuento";

        div.innerHTML = `
            <p><strong>${d.nombre}</strong></p>
            <p>Descuento: ${d.porcentaje}%</p>
            <p>Válido hasta: ${d.fecha}</p>
            <button class="eliminar" data-index="${index}">Eliminar</button>
        `;

        listaDescuentos.appendChild(div);
    });

    // Botones para eliminar
    document.querySelectorAll(".eliminar").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.dataset.index;
            eliminarDescuento(index);
        });
    });
}




function eliminarDescuento(index) {
    const descuentos = JSON.parse(localStorage.getItem("descuentosActivos")) || [];
    descuentos.splice(index, 1);

    localStorage.setItem("descuentosActivos", JSON.stringify(descuentos));
    mostrarDescuentos();
}


// ===============================
//     CARGAR DESCUENTOS AL INICIAR
// ===============================
mostrarDescuentos();
