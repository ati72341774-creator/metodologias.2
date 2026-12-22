// Función para obtener la lista guardada en LocalStorage
function obtenerSolicitudes() {
    const datos = localStorage.getItem('solicitudes_db');
    return datos ? JSON.parse(datos) : [];
}

// Evento al enviar el formulario (Requisito 1, 2, 3 y 4)
document.getElementById('formSolicitud').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombre').value.trim();
    const area = document.getElementById('area').value.trim();
    const tipo = document.getElementById('tipo').value;
    const descripcion = document.getElementById('descripcion').value.trim();

    if (!nombre || !area || !tipo || !descripcion) {
        alert("Por favor, complete todos los campos obligatorios.");
        return;
    }

    const solicitudes = obtenerSolicitudes();

    // Generar código único correlativo (Ej: SOL-2026-001)
    const numero = String(solicitudes.length + 1).padStart(3, '0');
    const codigoUnico = `SOL-2026-${numero}`;

    // Crear el objeto de la solicitud con estado inicial "Recibida"
    const nuevaSolicitud = {
        codigo: codigoUnico,
        nombre: nombre,
        area: area,
        tipo: tipo,
        descripcion: descripcion,
        estado: "Recibida",
        fecha: new Date().toLocaleString()
    };

    // Guardar en LocalStorage
    solicitudes.push(nuevaSolicitud);
    localStorage.setItem('solicitudes_db', JSON.stringify(solicitudes));

    // Mostrar confirmación al usuario
    const msgExito = document.getElementById('msgExito');
    msgExito.innerHTML = `✅ <strong>¡Solicitud registrada con éxito!</strong><br>
                          Tu código único de seguimiento es: <strong>${codigoUnico}</strong><br>
                          Estado inicial: <strong>Recibida</strong>`;
    msgExito.style.display = 'block';

    // Limpiar el formulario
    document.getElementById('formSolicitud').reset();
});

// Función para consultar por código (Requisito 5)
function buscarSolicitud() {
    const codigoInput = document.getElementById('codigoBuscar').value.trim().toUpperCase();
    const msgError = document.getElementById('msgError');
    const resultado = document.getElementById('resultado');

    msgError.style.display = 'none';
    resultado.style.display = 'none';

    if (!codigoInput) {
        msgError.textContent = "Por favor, ingrese un código para buscar.";
        msgError.style.display = 'block';
        return;
    }

    const solicitudes = obtenerSolicitudes();
    const encontrada = solicitudes.find(s => s.codigo === codigoInput);

    if (encontrada) {
        resultado.innerHTML = `
            <p><strong>Código:</strong> ${encontrada.codigo}</p>
            <p><strong>Estado:</strong> <span class="badge">${encontrada.estado}</span></p>
            <p><strong>Fecha de registro:</strong> ${encontrada.fecha}</p>
            <p><strong>Solicitante:</strong> ${encontrada.nombre} (${encontrada.area})</p>
            <p><strong>Tipo:</strong> ${encontrada.tipo}</p>
            <p><strong>Descripción:</strong> ${encontrada.descripcion}</p>
        `;
        resultado.style.display = 'block';
    } else {
        msgError.textContent = `❌ No se encontró ninguna solicitud con el código "${codigoInput}".`;
        msgError.style.display = 'block';
    }
}