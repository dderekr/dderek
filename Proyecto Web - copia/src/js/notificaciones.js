
function pedirPermisoNotificacion(){
    if(Notification.permission !== "granted"){
        Notification.requestPermission().then((permiso) => {
            if(permiso === "granted"){
                console.log("✅ Permiso concedido para notificaciones.");
            }else{
                console.warn("🚫 Permiso denegado para notificaciones");
            }

        });
    }
}

//Funcion para mostrar la notificacion
function mostrarNotificacion(titulo, mensaje){
    if(Notification.permission === "granted"){
        new Notification(titulo, {
            body:mensaje,
            icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png"
        });
    }else{
        alert(mensaje);
    }
}

//Detecta si se agrego algo nuevo
function activarNotificaciones(nombreApartado, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if(!contenedor) return;

    const observer = new MutationObserver ((mutations) => {
        mutations.forEach((mutation) => {
            if(mutation.addedNodes.length > 0) {
                mostrarNotificacion(
                    "Nuevo Evento Agregado 🎉",
                    `Se agrego un nuevo evento en el apartado de ${nombreApartado}`
                );
            }

        });

    });

    observer.observe(contenedor, { childList: true, subtree: true });
}

document.addEventListener("DOMContentLoaded", () => {
    pedirPermisoNotificacion();

    const tituloPaguina = document.querySelector("h1")?.textContent.toLowerCase () || "";

    if(tituloPaguina.includes("viaje") || tituloPaguina.includes("viajes")) {
        activarNotificaciones ("viajes", "contenedorViajes");
    }
    else if(tituloPaguina.includes("evento") || tituloPaguina.includes("eventos")) {
        activarNotificaciones("evento", "contenedorEventos");
    }
    
    
});


