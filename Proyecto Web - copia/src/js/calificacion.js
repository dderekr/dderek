class CalificacionServicio {
    constructor() {
        this.calificacion = 0;
        this.init();
    }

    init() {
        this.inicializarEstrellas();
        this.agregarEventListeners();
    }

    inicializarEstrellas() {
        const estrellas = document.querySelectorAll('.estrella');
        
        estrellas.forEach(estrella => {
            estrella.addEventListener('click', () => {
                this.seleccionarCalificacion(parseInt(estrella.dataset.value));
            });

            estrella.addEventListener('mouseover', () => {
                this.resaltarEstrellas(parseInt(estrella.dataset.value));
            });
        });

        document.getElementById('estrellas').addEventListener('mouseleave', () => {
            this.resaltarEstrellas(this.calificacion);
        });
    }

    seleccionarCalificacion(valor) {
        this.calificacion = valor;
        this.resaltarEstrellas(valor);
        this.actualizarTextoCalificacion(valor);
        this.habilitarBotonEnviar();
    }

    resaltarEstrellas(hasta) {
        const estrellas = document.querySelectorAll('.estrella');
        
        estrellas.forEach(estrella => {
            const valorEstrella = parseInt(estrella.dataset.value);
            if (valorEstrella <= hasta) {
                estrella.classList.add('seleccionada');
            } else {
                estrella.classList.remove('seleccionada');
            }
        });
    }

    actualizarTextoCalificacion(calificacion) {
        const texto = document.getElementById('texto-calificacion');
        const textos = {
            1: "Lamentamos tu experiencia",
            2: "Trabajaremos para mejorar",
            3: "Seguiremos mejorando",
            4: "Nos alegra tu respuesta",
            5: "¡Gracias por tu excelente calificacion!"
        };
        
        texto.textContent = textos[calificacion] || "Selecciona una calificacion";
    }

    habilitarBotonEnviar() {
        const btnEnviar = document.querySelector('.btn-enviar');
        btnEnviar.disabled = this.calificacion === 0;
    }

    agregarEventListeners() {
        const form = document.getElementById('form-calificacion');
        const btnSaltar = document.getElementById('btn-saltar');
        const btnCerrar = document.getElementById('btn-cerrar');
        const btnCerrarModal = document.getElementById('btn-cerrar-modal');

        form.addEventListener('submit', (e) => this.enviarCalificacion(e));
        btnSaltar.addEventListener('click', () => this.saltarCalificacion());
        btnCerrar.addEventListener('click', () => this.cerrarCalificacion());
        btnCerrarModal.addEventListener('click', () => this.cerrarModal());
    }

    enviarCalificacion(e) {
        e.preventDefault();
        
        const comentario = document.getElementById('comentario').value;
        
        const datosCalificacion = {
            calificacion: this.calificacion,
            comentario: comentario,
            fecha: new Date().toISOString()
        };
        
        console.log('Datos de calificacion:', datosCalificacion);
        
        this.guardarCalificacion(datosCalificacion);
        this.mostrarModal();
    }

    guardarCalificacion(datos) {
        let calificaciones = JSON.parse(localStorage.getItem('calificacionesServicio')) || [];
        calificaciones.push(datos);
        localStorage.setItem('calificacionesServicio', JSON.stringify(calificaciones));
    }

    saltarCalificacion() {
        if (confirm('¿Estás seguro de que quieres saltar la calificación? Podras calificar más tarde.')) {
            // REDIRIGIR A SERVICIO AL CLIENTE
            window.location.href = 'servicio.html'; 
        }
    }

    cerrarCalificacion() {
        // REDIRIGIR A SERVICIO AL CLIENTE
        window.location.href = 'servicio.html'; 
    }

    mostrarModal() {
        const modal = document.getElementById('modal-confirmacion');
        modal.classList.add('mostrar');
    }

    cerrarModal() {
        const modal = document.getElementById('modal-confirmacion');
        modal.classList.remove('mostrar');
        // Redirigir después de 1 segundo para que se vea el mensaje de confirmación
        setTimeout(() => {
            window.location.href = 'servicio-cliente.html'; // ← CAMBIA ESTA URL
        }, 1000);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new CalificacionServicio();
});

