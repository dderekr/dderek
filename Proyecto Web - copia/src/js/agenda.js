class AgendaManager {
    constructor() {
        this.eventos = this.obtenerEventosLocalStorage();
        this.init();
    }

    init() {
        this.cargarEventos();
        this.agregarEventListeners();
    }

    agregarEventListeners() {
        const formulario = document.getElementById('formulario-agendar');
        formulario.addEventListener('submit', (e) => this.agregarEvento(e));
    }

    agregarEvento(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const evento = {
            id: Date.now(),
            titulo: formData.get('titulo'),
            tipo: formData.get('tipo'),
            fecha: formData.get('fecha'),
            hora: formData.get('hora'),
            ubicacion: formData.get('ubicacion'),
            descripcion: formData.get('descripcion')
        };

        this.eventos.push(evento);
        this.guardarEventosLocalStorage();
        this.cargarEventos();
        e.target.reset();
        
        this.mostrarMensaje('Evento agendado correctamente!', 'success');
    }

    eliminarEvento(id) {
        this.eventos = this.eventos.filter(evento => evento.id !== id);
        this.guardarEventosLocalStorage();
        this.cargarEventos();
        this.mostrarMensaje('Evento eliminado', 'info');
    }

    cargarEventos() {
        const lista = document.getElementById('lista-eventos');
        lista.innerHTML = '';

        if (this.eventos.length === 0) {
            lista.innerHTML = '<p style="text-align: center; color: gray;">No hay Tareas Pendientes</p>';
            return;
        }

        //Orden de lo agendado
        this.eventos.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

        this.eventos.forEach(evento => {
            const eventoElement = document.createElement('div');
            eventoElement.className = 'evento-item';
            eventoElement.innerHTML = `
                <div class="evento-titulo">${evento.titulo} <span style="background: #2895e8ff; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem; margin-left: 8px;">${evento.tipo}</span></div>
                <div class="evento-detalles">
                    <span> Fecha: ${this.formatearFecha(evento.fecha)}</span>
                    <span> Hora: ${evento.hora}</span>
                </div>

                ${evento.descripcion ? `<p style="margin-top: 0.5rem; font-size: 0.9rem;">${evento.descripcion}</p>` : ''}
                <button class="btn-eliminar" onclick="agendaManager.eliminarEvento(${evento.id})">
                    Eliminar
                </button>
            `;
            lista.appendChild(eventoElement);
        });
    }

    formatearFecha(fechaString) {
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(fechaString).toLocaleDateString('es-ES', opciones);
    }

    obtenerEventosLocalStorage() {
        const eventos = localStorage.getItem('eventosAgendados');
        return eventos ? JSON.parse(eventos) : [];
    }

    guardarEventosLocalStorage() {
        localStorage.setItem('eventosAgendados', JSON.stringify(this.eventos));
    }

    mostrarMensaje(mensaje, tipo) {
        //mensaje al guardar y eliminar
        const mensajeElement = document.createElement('div');
        mensajeElement.textContent = mensaje;
        mensajeElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

        if (tipo === 'success') {
            mensajeElement.style.background = '#1ecfdcff';
        } else {
            mensajeElement.style.background = '#801511ff';
        }

        document.body.appendChild(mensajeElement);

        //eliminacion despues de 3s
        setTimeout(() => {
            mensajeElement.remove();
        }, 3000);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.agendaManager = new AgendaManager();
});

//Estilos para la animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

document.head.appendChild(style);
