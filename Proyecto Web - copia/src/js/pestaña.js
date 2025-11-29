const modal = document.getElementById("modalViaje");
const titulomodal =document.getElementById("titulomodal");
const descripcionmodal = document.getElementById("descripcionmodal");
const preciomodal = document.getElementById("preciomodal");
const cerrarmodal = document.getElementById("cerrarmodal");
const claseSelect = document.getElementById("clase");
const comprarModal = document.getElementById("comprarModal");
const ContraseñaInput =document.getElementById("contraseñaPago");
const  numTarjeta = document.getElementById("numTarjeta");
const fechaExp = document.getElementById("fechaExp");
const cvv = document.getElementById("cvv");
const cantidadInput = document.getElementById("cantidad");

function calcularPrecio(precioBase){
    const cantidad = parseInt(cantidadInput.value) || 1;
    const clase = claseSelect.value;

    let precioFinal = precioBase;

    if(clase === "Economica Premium") precioFinal += 1000;
    if(clase === "Primera clase") precioFinal += 3000;
    if(clase === "Business") precioFinal += 6000;

    return precioFinal* cantidad;
}

function activarmodal (viaje) {
    viaje.addEventListener("click", () => {
        const nombre = viaje.querySelector("h3").textContent;

        let descripcion = "";
        let precioBase =8000;

        switch(nombre){
            case "Ciudad de Mexico":
                descripcion = "Explora el corazón vibrante de México. Admira sus monumentos históricos, saborea su deliciosa comida típica y disfruta de una ciudad llena de cultura, color y vida en cada rincón.";
                precioBase = 1500;
                break;

            case "Merida, Yucatan":
                descripcion = "Descubre la “Ciudad Blanca”, un destino lleno de historia, cultura y calidez. Recorre sus calles coloniales, prueba su exquisita gastronomía y disfruta de la magia maya que la rodea"
                precioBase = 2000;
                break;

            case "Guadalajara, Jalisco":
                descripcion = "Vive la esencia del mariachi y el tequila en la cuna de las tradiciones mexicanas. Recorre sus plazas, disfruta su vibrante vida cultural y déjate cautivar por su espíritu alegre.";
                precioBase = 1700;
                break;

            case "Monterrey, Nuevo Leon":
                descripcion = "Descubre la modernidad y la naturaleza en una sola ciudad. Admira sus montañas imponentes, disfruta su gastronomía norteña y vive la energía de su ambiente urbano y dinámico";
                precioBase = 1600;
                break;

            case "Puebla":
                descripcion = "Explora una ciudad llena de historia, cultura y sabor. Maravíllate con su arquitectura colonial, prueba su famosa gastronomía y disfruta del encanto que se siente en cada calle."
                precioBase = 1500;
                break;

            case "Tulum":
                descripcion = " Un paraíso frente al mar Caribe. Disfruta de playas de arena blanca, aguas turquesa y las majestuosas ruinas mayas junto al mar. Tulum combina naturaleza, cultura y relajación en un solo destino inolvidable."
                precioBase = 3000;
                break;

            case "Cancun Quintanaroo":
                descripcion = "Descubre un paraíso tropical de playas turquesa y arenas blancas. Cancún ofrece diversión, naturaleza y cultura, con actividades que van desde relajarte bajo el sol hasta disfrutar de su vibrante vida nocturna y deportes acuáticos."
                precioBase = 3500;
                break;

            case "Mazatlan":
                descripcion = "Vive la magia del Pacífico en Mazatlán, con playas doradas, malecón lleno de vida y un centro histórico lleno de encanto. Disfruta de su gastronomía, sus tradiciones y la alegría de sus festivales y carnaval."
                precioBase = 2000;
                break;

            case "Puerto vallarta":
                descripcion = "Disfruta de un destino que combina playas espectaculares con montañas y selva tropical. Recorre su malecón, explora sus calles llenas de arte y vive la calidez y alegría que hacen de Puerto Vallarta un lugar inolvidable."
                precioBase = 2000;
                break;

            case "Huatulco":
                descripcion = "Descubre un paraíso natural con nueve bahías y aguas cristalinas. Huatulco ofrece tranquilidad, paisajes impresionantes y una mezcla perfecta entre ecoturismo, sol y mar.";
                precioBase = 2800;
                break;

            case "Las vegas":
                descripcion = "Vive la emoción de la ciudad que nunca duerme. Disfruta de sus espectáculos, casinos y luces deslumbrantes, además de una gran oferta gastronómica y de entretenimiento que la hacen única en el mundo";
                precioBase = 8000;
                break;

            case "Paris, Francia":
                descripcion = "Conocida como la “Ciudad de la Luz”, París enamora con su elegancia, arte y romanticismo. Recorre la Torre Eiffel, el Louvre y sus encantadoras calles llenas de historia, moda y gastronomía incomparable.";
                precioBase = 30000;
                break;

            case "Kioto":
                descripcion = "Antigua capital imperial, Kioto cautiva con sus templos, jardines y tradiciones milenarias. Pasea por sus calles llenas de historia, contempla los cerezos en flor y descubre la esencia más pura de la cultura japonesa.";
                precioBase = 40000;
                break;

            default:
                descripcion = "muyyyy"
                precioBase = 8000;
    

                

        }


        titulomodal.textContent = nombre;
        descripcionmodal.textContent = descripcion;
        preciomodal.textContent = `Precio: $${precioBase}`;

        modal.classList.add("visible");

        function actualizarPrecio(){
            const total = calcularPrecio(precioBase);
            preciomodal.textContent = `Precio total: $${total}`;
        }

        actualizarPrecio();
        claseSelect.onchange = actualizarPrecio;
        cantidadInput.oninput = actualizarPrecio;


    });
}

cerrarmodal.addEventListener("click", () => modal.classList.remove("visible"));

comprarModal.addEventListener("click", () => {
    const metodoSeleccionado = document.querySelector('input[name="metodo"]:checked');
    const metodo = metodoSeleccionado ? metodoSeleccionado.value : null;
    const contraseña = ContraseñaInput.value.trim();

    if(!metodo){
        alert("Selecciona un metodo de Pago antes de continuar");
        return;
    }

    if(!numTarjeta.value.trim()){
        alert("Ingrese el numero de la Tarjeta");
        return;
    }

    if(!fechaExp.value.trim()){
        alert("Ingresa la fecha de expiración (MM/AA)");
        return;
    }

    if(!cvv.value.trim()){
        alert("Ingrese el codigo CVV");
        return;
    }

    if(!contraseña){
        alert("Ingresa tu contraseña para confirmar la compra");
        return;
    }

    const comprar = {
        destino: titulomodal.textContent,
        aerolinea:  document.getElementById("aerolinea").value,
        clase: claseSelect.value,
        cantidad: cantidadInput.value,
        precio: preciomodal.textContent.replace("Precio total: $", ""),
        metodo: metodo,
        fecha: new Date().toDateString()
    }

    let historial = JSON.parse(localStorage.getItem("historialCompras")) || [];
    historial.push(comprar);
    localStorage.setItem("historialCompras", JSON.stringify(historial))

    alert(
        ` Has comprado el viaje a ${titulomodal.textContent}.
        Tu pago se completo exitosamente. ¡Gracias por su compra!alert`

    );
});


document.querySelectorAll(".product-1").forEach(activarmodal);