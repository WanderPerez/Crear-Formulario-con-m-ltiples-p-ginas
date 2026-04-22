let datosGlobales = {
    datos_personales: [],
    familiares: [],
    condiciones_preexistentes: [],
    internamientos: []
};

let nextIds = {
    datos_personales: 1,
    familiares: 1,
    condiciones_preexistentes: 1,
    internamientos: 1
};

let editandoId = null;

function inicializarDatos() {
    const datosGuardados = localStorage.getItem('formularioMedico');
    if (datosGuardados) {
        datosGlobales = JSON.parse(datosGuardados);
        calcularNextIds();
    }
}

function calcularNextIds() {
    nextIds.datos_personales = Math.max(...datosGlobales.datos_personales.map(p => p.id), 0) + 1;
    nextIds.familiares = Math.max(...datosGlobales.familiares.map(p => p.id), 0) + 1;
    nextIds.condiciones_preexistentes = Math.max(...datosGlobales.condiciones_preexistentes.map(p => p.id), 0) + 1;
    nextIds.internamientos = Math.max(...datosGlobales.internamientos.map(p => p.id), 0) + 1;
}

function guardarDatos() {
    localStorage.setItem('formularioMedico', JSON.stringify(datosGlobales));
}

function mostrarMensaje(texto, tipo) {
    const container = document.querySelector('.content');
    if (!container) return;
    
    const existing = container.querySelector('.success-message, .error-message');
    if (existing) existing.remove();
    
    const mensaje = document.createElement('div');
    mensaje.className = tipo === 'success' ? 'success-message' : 'error-message';
    mensaje.textContent = texto;
    container.insertBefore(mensaje, container.firstChild);
    
    setTimeout(() => {
        mensaje.remove();
    }, 3000);
}

function cargarDatosPersonales() {
    const container = document.getElementById('lista-personas');
    if (!container) return;
    
    if (datosGlobales.datos_personales.length === 0) {
        container.innerHTML = '<p class="empty-message">No hay personas registradas.</p>';
        return;
    }
    
    let html = '<table><thead><tr><th>ID</th><th>Nombre</th><th>Cédula</th><th>Teléfono</th><th>Acciones</th></tr></thead><tbody>';
    
    datosGlobales.datos_personales.forEach(persona => {
        html += `<tr>
            <td>${persona.id}</td>
            <td>${persona.nombre}</td>
            <td>${persona.cedula}</td>
            <td>${persona.telefono || '-'}</td>
            <td>
                <button class="edit-btn" onclick="editarPersona(${persona.id})">Editar</button>
                <button class="delete-btn" onclick="eliminarPersona(${persona.id})">Eliminar</button>
            </td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function configurarEventosDatos() {
    const form = document.getElementById('form-datos-personales');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const datos = {
            id: editandoId || nextIds.datos_personales,
            nombre: document.getElementById('nombre').value,
            fecha_nacimiento: document.getElementById('fecha_nacimiento').value,
            cedula: document.getElementById('cedula').value,
            sexo: document.getElementById('sexo').value,
            estado_civil: document.getElementById('estado_civil').value,
            direccion: document.getElementById('direccion').value,
            telefono: document.getElementById('telefono').value,
            email: document.getElementById('email').value,
            ocupacion: document.getElementById('ocupacion').value
        };
        
        if (editandoId) {
            const index = datosGlobales.datos_personales.findIndex(p => p.id === editandoId);
            datosGlobales.datos_personales[index] = datos;
            editandoId = null;
            mostrarMensaje('Registro actualizado correctamente', 'success');
        } else {
            datosGlobales.datos_personales.push(datos);
            nextIds.datos_personales++;
            mostrarMensaje('Registro grabado correctamente', 'success');
        }
        
        guardarDatos();
        form.reset();
        cargarDatosPersonales();
    });
}

function editarPersona(id) {
    const persona = datosGlobales.datos_personales.find(p => p.id === id);
    if (!persona) return;
    
    editandoId = id;
    document.getElementById('nombre').value = persona.nombre;
    document.getElementById('fecha_nacimiento').value = persona.fecha_nacimiento;
    document.getElementById('cedula').value = persona.cedula;
    document.getElementById('sexo').value = persona.sexo;
    document.getElementById('estado_civil').value = persona.estado_civil || '';
    document.getElementById('direccion').value = persona.direccion || '';
    document.getElementById('telefono').value = persona.telefono || '';
    document.getElementById('email').value = persona.email || '';
    document.getElementById('ocupacion').value = persona.ocupacion || '';
    
    window.scrollTo(0, 0);
    mostrarMensaje('Editando registro. Modifique los datos y grabarlos.', 'success');
}

function eliminarPersona(id) {
    if (confirm('¿Eliminar este registro?')) {
        datosGlobales.datos_personales = datosGlobales.datos_personales.filter(p => p.id !== id);
        guardarDatos();
        cargarDatosPersonales();
        mostrarMensaje('Registro eliminado', 'success');
    }
}

function cargarFamiliares() {
    const container = document.getElementById('lista-familiares');
    if (!container) return;
    
    if (datosGlobales.familiares.length === 0) {
        container.innerHTML = '<p class="empty-message">No hay familiares registrados.</p>';
        return;
    }
    
    let html = '<table><thead><tr><th>ID</th><th>Nombre</th><th>Parentesco</th><th>Edad</th><th>Teléfono</th><th>Acciones</th></tr></thead><tbody>';
    
    datosGlobales.familiares.forEach(familiar => {
        html += `<tr>
            <td>${familiar.id}</td>
            <td>${familiar.nombre}</td>
            <td>${familiar.parentesco}</td>
            <td>${familiar.edad}</td>
            <td>${familiar.telefono || '-'}</td>
            <td>
                <button class="edit-btn" onclick="editarFamiliar(${familiar.id})">Editar</button>
                <button class="delete-btn" onclick="eliminarFamiliar(${familiar.id})">Eliminar</button>
            </td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function configurarEventosFamiliares() {
    const form = document.getElementById('form-familiares');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const datos = {
            id: editandoId || nextIds.familiares,
            id_persona: 1,
            nombre: document.getElementById('nombre_familiar').value,
            parentesco: document.getElementById('parentesco').value,
            edad: document.getElementById('edad_familiar').value,
            telefono: document.getElementById('telefono_familiar').value
        };
        
        if (editandoId) {
            const index = datosGlobales.familiares.findIndex(f => f.id === editandoId);
            datosGlobales.familiares[index] = datos;
            editandoId = null;
            mostrarMensaje('Familiar actualizado correctamente', 'success');
        } else {
            datosGlobales.familiares.push(datos);
            nextIds.familiares++;
            mostrarMensaje('Familiar agregado correctamente', 'success');
        }
        
        guardarDatos();
        form.reset();
        cargarFamiliares();
    });
}

function editarFamiliar(id) {
    const familiar = datosGlobales.familiares.find(f => f.id === id);
    if (!familiar) return;
    
    editandoId = id;
    document.getElementById('nombre_familiar').value = familiar.nombre;
    document.getElementById('parentesco').value = familiar.parentesco;
    document.getElementById('edad_familiar').value = familiar.edad;
    document.getElementById('telefono_familiar').value = familiar.telefono || '';
    
    window.scrollTo(0, 0);
    mostrarMensaje('Editando familiar. Modifique y grabelo.', 'success');
}

function eliminarFamiliar(id) {
    if (confirm('¿Eliminar este familiar?')) {
        datosGlobales.familiares = datosGlobales.familiares.filter(f => f.id !== id);
        guardarDatos();
        cargarFamiliares();
        mostrarMensaje('Familiar eliminado', 'success');
    }
}

function cargarCondiciones() {
    const container = document.getElementById('lista-condiciones');
    if (!container) return;
    
    if (datosGlobales.condiciones_preexistentes.length === 0) {
        container.innerHTML = '<p class="empty-message">No hay condiciones registradas.</p>';
        return;
    }
    
    let html = '<table><thead><tr><th>ID</th><th>Enfermedad</th><th>Tiempo</th><th>Tratamiento</th><th>Médico</th><th>Acciones</th></tr></thead><tbody>';
    
    datosGlobales.condiciones_preexistentes.forEach(cond => {
        html += `<tr>
            <td>${cond.id}</td>
            <td>${cond.enfermedad}</td>
            <td>${cond.tiempo_enfermedad}</td>
            <td>${cond.tratamiento_actual || '-'}</td>
            <td>${cond.medico_tratante || '-'}</td>
            <td>
                <button class="edit-btn" onclick="editarCondicion(${cond.id})">Editar</button>
                <button class="delete-btn" onclick="eliminarCondicion(${cond.id})">Eliminar</button>
            </td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function configurarEventosCondiciones() {
    const form = document.getElementById('form-condiciones');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const datos = {
            id: editandoId || nextIds.condiciones_preexistentes,
            id_persona: 1,
            enfermedad: document.getElementById('enfermedad').value,
            tiempo_enfermedad: document.getElementById('tiempo_enfermedad').value,
            tratamiento_actual: document.getElementById('tratamiento_actual').value,
            medico_tratante: document.getElementById('medico_tratante').value
        };
        
        if (editandoId) {
            const index = datosGlobales.condiciones_preexistentes.findIndex(c => c.id === editandoId);
            datosGlobales.condiciones_preexistentes[index] = datos;
            editandoId = null;
            mostrarMensaje('Condición actualizada correctamente', 'success');
        } else {
            datosGlobales.condiciones_preexistentes.push(datos);
            nextIds.condiciones_preexistentes++;
            mostrarMensaje('Condición agregada correctamente', 'success');
        }
        
        guardarDatos();
        form.reset();
        cargarCondiciones();
    });
}

function editarCondicion(id) {
    const condicion = datosGlobales.condiciones_preexistentes.find(c => c.id === id);
    if (!condicion) return;
    
    editandoId = id;
    document.getElementById('enfermedad').value = condicion.enfermedad;
    document.getElementById('tiempo_enfermedad').value = condicion.tiempo_enfermedad;
    document.getElementById('tratamiento_actual').value = condicion.tratamiento_actual || '';
    document.getElementById('medico_tratante').value = condicion.medico_tratante || '';
    
    window.scrollTo(0, 0);
    mostrarMensaje('Editando condición. Modifique y grabelo.', 'success');
}

function eliminarCondicion(id) {
    if (confirm('¿Eliminar esta condición?')) {
        datosGlobales.condiciones_preexistentes = datosGlobales.condiciones_preexistentes.filter(c => c.id !== id);
        guardarDatos();
        cargarCondiciones();
        mostrarMensaje('Condición eliminada', 'success');
    }
}

function cargarInternamientos() {
    const container = document.getElementById('lista-internamientos');
    if (!container) return;
    
    if (datosGlobales.internamientos.length === 0) {
        container.innerHTML = '<p class="empty-message">No hay internamientos registrados.</p>';
        return;
    }
    
    let html = '<table><thead><tr><th>ID</th><th>Fecha</th><th>Centro Médico</th><th>Diagnóstico</th><th>Días</th><th>Acciones</th></tr></thead><tbody>';
    
    datosGlobales.internamientos.forEach(intern => {
        html += `<tr>
            <td>${intern.id}</td>
            <td>${intern.fecha}</td>
            <td>${intern.centro_medico}</td>
            <td>${intern.diagnostico}</td>
            <td>${intern.dias_internado || '-'}</td>
            <td>
                <button class="edit-btn" onclick="editarInternamiento(${intern.id})">Editar</button>
                <button class="delete-btn" onclick="eliminarInternamiento(${intern.id})">Eliminar</button>
            </td>
        </tr>`;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function configurarEventosInternamientos() {
    const form = document.getElementById('form-internamientos');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const datos = {
            id: editandoId || nextIds.internamientos,
            id_persona: 1,
            fecha: document.getElementById('fecha_internamiento').value,
            centro_medico: document.getElementById('centro_medico').value,
            diagnostico: document.getElementById('diagnostico').value,
            dias_internado: document.getElementById('dias_internado').value
        };
        
        if (editandoId) {
            const index = datosGlobales.internamientos.findIndex(i => i.id === editandoId);
            datosGlobales.internamientos[index] = datos;
            editandoId = null;
            mostrarMensaje('Internamiento actualizado correctamente', 'success');
        } else {
            datosGlobales.internamientos.push(datos);
            nextIds.internamientos++;
            mostrarMensaje('Internamiento agregado correctamente', 'success');
        }
        
        guardarDatos();
        form.reset();
        cargarInternamientos();
    });
}

function editarInternamiento(id) {
    const internamiento = datosGlobales.internamientos.find(i => i.id === id);
    if (!internamiento) return;
    
    editandoId = id;
    document.getElementById('fecha_internamiento').value = internamiento.fecha;
    document.getElementById('centro_medico').value = internamiento.centro_medico;
    document.getElementById('diagnostico').value = internamiento.diagnostico;
    document.getElementById('dias_internado').value = internamiento.dias_internado || '';
    
    window.scrollTo(0, 0);
    mostrarMensaje('Editando internamiento. Modifique y grabelo.', 'success');
}

function eliminarInternamiento(id) {
    if (confirm('¿Eliminar este internamiento?')) {
        datosGlobales.internamientos = datosGlobales.internamientos.filter(i => i.id !== id);
        guardarDatos();
        cargarInternamientos();
        mostrarMensaje('Internamiento eliminado', 'success');
    }
}

function presentarTodosLosDatos() {
    const container = document.getElementById('presentacion-datos');
    if (!container) return;
    
    let html = '';
    
    if (datosGlobales.datos_personales.length === 0 && 
        datosGlobales.familiares.length === 0 && 
        datosGlobales.condiciones_preexistentes.length === 0 && 
        datosGlobales.internamientos.length === 0) {
        html = '<p class="empty-message">No hay datos registrados. Complete los formularios en las páginas anteriores.</p>';
        container.innerHTML = html;
        return;
    }
    
    if (datosGlobales.datos_personales.length > 0) {
        html += '<div class="data-display"><h3>Datos Personales</h3>';
        datosGlobales.datos_personales.forEach(persona => {
            html += `<div class="data-item">
                <strong>ID:</strong> ${persona.id} | 
                <strong>Nombre:</strong> ${persona.nombre} | 
                <strong>Cédula:</strong> ${persona.cedula}<br>
                <strong>Fecha Nac.:</strong> ${persona.fecha_nacimiento} | 
                <strong>Sexo:</strong> ${persona.sexo} | 
                <strong>Estado Civil:</strong> ${persona.estado_civil || '-'}<br>
                <strong>Dirección:</strong> ${persona.direccion || '-'} | 
                <strong>Teléfono:</strong> ${persona.telefono || '-'} | 
                <strong>Email:</strong> ${persona.email || '-'}
            </div>`;
        });
        html += '</div>';
    }
    
    if (datosGlobales.familiares.length > 0) {
        html += '<div class="data-display"><h3>Familiares</h3>';
        datosGlobales.familiares.forEach(fam => {
            html += `<div class="data-item">
                <strong>ID:</strong> ${fam.id} | 
                <strong>Nombre:</strong> ${fam.nombre} | 
                <strong>Parentesco:</strong> ${fam.parentesco} | 
                <strong>Edad:</strong> ${fam.edad} años | 
                <strong>Teléfono:</strong> ${fam.telefono || '-'}
            </div>`;
        });
        html += '</div>';
    }
    
    if (datosGlobales.condiciones_preexistentes.length > 0) {
        html += '<div class="data-display"><h3>Condiciones Pre-Existentes de Salud</h3>';
        datosGlobales.condiciones_preexistentes.forEach(cond => {
            html += `<div class="data-item">
                <strong>ID:</strong> ${cond.id} | 
                <strong>Enfermedad:</strong> ${cond.enfermedad} | 
                <strong>Tiempo:</strong> ${cond.tiempo_enfermedad}<br>
                <strong>Tratamiento:</strong> ${cond.tratamiento_actual || '-'} | 
                <strong>Médico:</strong> ${cond.medico_tratante || '-'}
            </div>`;
        });
        html += '</div>';
    }
    
    if (datosGlobales.internamientos.length > 0) {
        html += '<div class="data-display"><h3>Internamientos Realizados</h3>';
        datosGlobales.internamientos.forEach(int => {
            html += `<div class="data-item">
                <strong>ID:</strong> ${int.id} | 
                <strong>Fecha:</strong> ${int.fecha} | 
                <strong>Centro:</strong> ${int.centro_medico}<br>
                <strong>Diagnóstico:</strong> ${int.diagnostico} | 
                <strong>Días:</strong> ${int.dias_internado || '-'}
            </div>`;
        });
        html += '</div>';
    }
    
    container.innerHTML = html;
}

function buscarTodosLosDatos() {
    const query = document.getElementById('busqueda-global').value.toLowerCase();
    const items = document.querySelectorAll('.data-item');
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'block' : 'none';
    });
}

function validarYAvanzar(paginaDestino) {
    const form = document.getElementById('form-datos-personales');
    if (!form) {
        location.href = paginaDestino;
        return;
    }
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    if (datosGlobales.datos_personales.length === 0) {
        alert('Debe registrar al menos una persona antes de continuar.');
        return;
    }
    
    location.href = paginaDestino;
}

function validarYAvanzarFamiliares(paginaDestino) {
    const form = document.getElementById('form-familiares');
    if (!form) {
        location.href = paginaDestino;
        return;
    }
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    if (datosGlobales.familiares.length === 0) {
        alert('Debe registrar al menos un familiar antes de continuar.');
        return;
    }
    
    location.href = paginaDestino;
}

function validarYAvanzarCondiciones(paginaDestino) {
    const form = document.getElementById('form-condiciones');
    if (!form) {
        location.href = paginaDestino;
        return;
    }
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    if (datosGlobales.condiciones_preexistentes.length === 0) {
        alert('Debe registrar al menos una condición de salud antes de continuar.');
        return;
    }
    
    location.href = paginaDestino;
}

function validarYAvanzarInternamientos(paginaDestino) {
    const form = document.getElementById('form-internamientos');
    if (!form) {
        location.href = paginaDestino;
        return;
    }
    
    if (datosGlobales.internamientos.length === 0) {
        alert('Debe registrar al menos un internamiento antes de continuar.');
        return;
    }
    
    location.href = paginaDestino;
}