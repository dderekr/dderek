const nombreUsuario = document.getElementById("nombreUsuario");
const corrreoUsuario = document.getElementById("correoUsuario");
const imagenPerfil = document.getElementById("imagenPerfil");

const archivoPerfil = document.getElementById("archivoPerfil");
const guardarPerfil = document.getElementById("guardarPerfil");
const cerrarSesion = document.getElementById("cerrarSesion");

const listaCompras = document.getElementById("listaCompras");
const listaFavoritos = document.getElementById("listaFavoritos");

function cargarDatos(){
    if(nombreUsuario){
        nombreUsuario.value =localStorage.getItem("nombreUsuario") || "";
    }

    if(corrreoUsuario){
        corrreoUsuario.value = localStorage.getItem("correoUsuario") || "";
        corrreoUsuario.disabled = true;
    }

    if(imagenPerfil){
       imagenPerfil.src = localStorage.getItem("fotoPerfil") || "imagenes/avatar.jpg";
    }

    mostrarCompras();
    mostrarFavoritos();
}

cargarDatos();

if(guardarPerfil){
    guardarPerfil.addEventListener("click", () => {
        localStorage.setItem("nombreUsuario", nombreUsuario.value.trim());
        alert("Cambios guardados con exito");
    });
}

if(archivoPerfil){
    archivoPerfil.addEventListener("change", function() {
        const reader = new FileReader();

        reader.onload = function() {
            imagenPerfil.src = reader.result;
            localStorage.setItem("fotoPerfil", reader.result);
        };

        reader.readAsDataURL(this.files[0]);
    });
}

if(cerrarSesion){
    cerrarSesion.addEventListener("click", () => {
        localStorage.clear();
        window.location.href = "iniciosecion.html";
    })
}

function mostrarCompras() {
    if(!listaCompras) return;

    const compras = JSON.parse(localStorage.getItem("compras")) || [];

    listaCompras.innerHTML = compras.length
    ? compras.map(c => `<div class="item"> ${c} </div>`).join("")
    : "<p>No tienes compras aun </p>";
}

function mostrarFavoritos() {
    if(!listaFavoritos) return;

    const favs = JSON.parse(localStorage.getItem("favoritos")) ||  [];

    listaFavoritos.innerHTML = favs.length
    ? favs.map(f => `<div class="item"> ${f}</div>`).join("")
    : "<p>No tienes favoritos aun</p>";

}

function cargarHistorialCompras(){
    const contenedor = document.getElementById("listaCompras");

    let historia = JSON.parse(localStorage.getItem("historialCompras")) || [];

    if(historia.length === 0){
        contenedor.innerHTML =  "<p>No tienes compras registradas</p>";
        return;
    }

    historia.sort((a, b) => new Date(b.fecha) - new Date (a.fecha));

    contenedor.innerHTML = "";

    historia.forEach((compra, index) =>{
        const item = document.createElement("div");
        item.classList.add("item-compra");

        item.innerHTML =`
             <h3>${compra.destino}</h3>
             <p><strong>Aerolínea:</strong>${compra.aerolinea}</p>
             <p><strong>Clase:</strong>${compra.clase}</p>
             <p><strong>Cantidad:</strong>${compra.cantidad}</p>
             <p><strong>Precio total:</strong>$${compra.precio}</p>
             <p><strong>Método de pago:</strong> ${compra.metodo}</p>
             <p><strong>Fecha:</strong>${compra.fecha}</p>

             <button class="btnEliminar" data-index="${index}">Eliminar</button>    
        `;

        contenedor.appendChild(item);
    });

    activarBotonesEliminar ();

}

function activarBotonesEliminar (){
    const botones = document.querySelectorAll(".btnEliminar");

    botones.forEach(btn => {
        btn.addEventListener("click", function () {
            const index = this.getAttribute("data-index");

            if(!confirm("¿Seguro que deseas eliminar esta compra?")) {
                return;
            }

            eliminarCompra(index);
        });
    });
}

function eliminarCompra (index) {

    const contenedor = document.getElementById("listaCompras");
    let historial =JSON.parse(localStorage.getItem("historialCompras")) || [];

    const item = document.querySelectorAll(".item-compra")[index];

    item.classList.add("remover");

    setTimeout(() => {
        historial.splice(index, 1);
        localStorage.setItem("historialCompras", JSON.stringify(historial));

        cargarHistorialCompras ();
        mostrarTotalGastado ();
    }, 300);

}

function mostrarTotalGastado (){

    const historia =JSON.parse(localStorage.getItem("historialCompras")) || [];

    let total = 0;

    historia.forEach(compra => {
        total += Number(compra.precio);

    });

    const totalGastado = document.getElementById("totalGastado");

    if(totalGastado) {

        totalGastado.textContent = "$" +total.toLocaleString();
    }

}

document.addEventListener("DOMContentLoaded", () => {
    cargarHistorialCompras();
    mostrarTotalGastado();
});