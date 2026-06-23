const menu = [
    { nombre: 'Bruschetta Clásica', descripcion: 'Pan tostado con tomate y albahaca fresca', precio: 4500, categoria: 'Entrada' },
    { nombre: 'Tabla de Quesos', descripcion: 'Selección de quesos importados con mermelada', precio: 7800, categoria: 'Entrada' },
    { nombre: 'Lomo al Vino Tinto', descripcion: 'Lomo de res en reducción de vino tinto', precio: 15500, categoria: 'Plato Fuerte' },
    { nombre: 'Pasta Carbonara', descripcion: 'Pasta con tocino, huevo y queso parmesano', precio: 10200, categoria: 'Plato Fuerte' },
    { nombre: 'Salmón a la Plancha', descripcion: 'Filete de salmón con vegetales al vapor', precio: 13800, categoria: 'Plato Fuerte' },
    { nombre: 'Tiramisú', descripcion: 'Postre italiano con café y mascarpone', precio: 5200, categoria: 'Postre' },
    { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá', precio: 4800, categoria: 'Postre' },
];

// Estructura de datos en memoria para almacenar las reservas
const listaReservasData = [];

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    actualizarResumen(); 
    
    const form = document.getElementById('form-reserva');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', validarFormulario);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        if (validarFormulario()) {
            agregarReserva();
        }
    });
});

function renderMenu(platosFiltrados = menu) {
    const contenedor = document.getElementById('contenedor-menu');
    contenedor.innerHTML = '';

    platosFiltrados.forEach(plato => {
        const card = document.createElement('div');
        card.className = 'card-plato';

        const categoriaSpan = document.createElement('span');
        categoriaSpan.className = 'categoria';
        categoriaSpan.textContent = plato.categoria;

        const titulo = document.createElement('h3');
        titulo.textContent = plato.nombre;

        const descripcion = document.createElement('p');
        descripcion.textContent = plato.descripcion;

        const precio = document.createElement('div');
        precio.className = 'precio';
        precio.textContent = `₡${plato.precio.toLocaleString('es-CR')}`;

        // Construir la jerarquía del nodo
        card.appendChild(categoriaSpan);
        card.appendChild(titulo);
        card.appendChild(descripcion);
        card.appendChild(precio);
        
        contenedor.appendChild(card);
    });
}


function filtrarCategoria(categoria) {
    const botones = document.querySelectorAll('.btn-filter');
    botones.forEach(btn => btn.classList.remove('active'));

    const idBoton = `btn-${categoria.replace(' ', '-')}`;
    const botonActivo = document.getElementById(idBoton);
    if (botonActivo) botonActivo.classList.add('active');

    if (categoria === 'Todos') {
        renderMenu(menu);
    } else {
        const filtrados = menu.filter(plato => plato.categoria === categoria);
        renderMenu(filtrados);
    }
}


function validarFormulario() {
    let formularioValido = true;

    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const fechaInput = document.getElementById('fecha');
    const personasInput = document.getElementById('personas');
    const btnSubmit = document.getElementById('btn-submit');

    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{5,}$/;
    const errorNombre = document.getElementById('error-nombre');
    if (!regexNombre.test(nombreInput.value.trim())) {
        errorNombre.textContent = 'El nombre debe tener mínimo 5 caracteres (solo letras y espacios).';
        formularioValido = false;
    } else {
        errorNombre.textContent = '';
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errorCorreo = document.getElementById('error-correo');
    if (!regexCorreo.test(correoInput.value.trim())) {
        errorCorreo.textContent = 'Ingrese un correo electrónico válido.';
        formularioValido = false;
    } else {
        errorCorreo.textContent = '';
    }

    const errorFecha = document.getElementById('error-fecha');
    if (!fechaInput.value) {
        errorFecha.textContent = 'La fecha de reserva es obligatoria.';
        formularioValido = false;
    } else {
        const fechaSeleccionada = new Date(fechaInput.value + 'T00:00:00');
        const fechaActual = new Date();
        fechaActual.setHours(0, 0, 0, 0); 

        if (fechaSeleccionada < fechaActual) {
            errorFecha.textContent = 'La fecha no puede ser una fecha pasada.';
            formularioValido = false;
        } else {
            errorFecha.textContent = '';
        }
    }

    const errorPersonas = document.getElementById('error-personas');
    const numPersonas = parseInt(personasInput.value, 10);
    if (isNaN(numPersonas) || numPersonas < 1 || numPersonas > 20) {
        errorPersonas.textContent = 'El número de personas debe ser entre 1 y 20.';
        formularioValido = false;
    } else {
        errorPersonas.textContent = '';
    }

    btnSubmit.disabled = !formularioValido;

    return formularioValido;
}

function agregarReserva() {
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const personas = parseInt(document.getElementById('personas').value, 10);

    const nuevaReserva = { nombre, correo, fecha, hora, personas };
    listaReservasData.push(nuevaReserva);

    const tablaBody = document.getElementById('lista-reservas');

    const fila = document.createElement('tr');
    fila.className = 'fila-reserva';

    if (personas >= 6) {
        fila.classList.add('resaltado');
    }

    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = nuevaReserva.nombre;

    const celdaCorreo = document.createElement('td');
    celdaCorreo.textContent = nuevaReserva.correo;

    const celdaFecha = document.createElement('td');
    celdaFecha.textContent = nuevaReserva.fecha;

    const celdaHora = document.createElement('td');
    celdaHora.textContent = nuevaReserva.hora;

    const celdaPersonas = document.createElement('td');
    celdaPersonas.textContent = nuevaReserva.personas;

    fila.appendChild(celdaNombre);
    fila.appendChild(celdaCorreo);
    fila.appendChild(celdaFecha);
    fila.appendChild(celdaHora);
    fila.appendChild(celdaPersonas);
    tablaBody.appendChild(fila);

    actualizarResumen();

    const form = document.getElementById('form-reserva');
    form.reset();
    document.getElementById('btn-submit').disabled = true;
}


function actualizarResumen() {
    const contenedorResumen = document.getElementById('resumen-reservas');
    contenedorResumen.innerHTML = ''; 

    const totalReservas = listaReservasData.length;
    
    const totalPersonas = listaReservasData.reduce((acumulador, reserva) => acumulador + reserva.personas, 0);

    let maxPersonasTexto = 'N/A';
    if (totalReservas > 0) {
        const reservaMayor = listaReservasData.reduce((max, reserva) => reserva.personas > max.personas ? reserva : max, listaReservasData[0]);
        maxPersonasTexto = `${reservaMayor.nombre} (${reservaMayor.personas} personas)`;
    }

    const pTotalReservas = document.createElement('p');
    pTotalReservas.innerHTML = `<strong>Total de reservas registradas:</strong> ${totalReservas}`;

    const pTotalPersonas = document.createElement('p');
    pTotalPersonas.innerHTML = `<strong>Total de personas esperadas:</strong> ${totalPersonas}`;

    const pMayorReserva = document.createElement('p');
    pMayorReserva.innerHTML = `<strong>Reserva con más personas:</strong> ${maxPersonasTexto}`;

    contenedorResumen.appendChild(pTotalReservas);
    contenedorResumen.appendChild(pTotalPersonas);
    contenedorResumen.appendChild(pMayorReserva);
}