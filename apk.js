const input = document.getElementById('ingresar-tarea');
const boton = document.querySelector('button');
const listaDeTarea = document.getElementById('lista-de-tareas');

function agregarTarea () {
    if (input.value.trim() !== '') {

        let tareaNueva = document.createElement('div');
        tareaNueva.classList.add('tarea');

        let texto = document.createElement('p');
        texto.innerText = input.value;
        tareaNueva.appendChild(texto);

        let iconos = document.createElement('div');
        iconos.classList.add('iconos');
        tareaNueva.appendChild(iconos);

        // COMPLETAR
        let completar = document.createElement('i');
        completar.classList.add('bi','bi-check-circle-fill','icono-completar');
        completar.addEventListener('click', completarTarea);

        // EDITAR ✏️ (RECOMENDADO)
        let editar = document.createElement('i');
        editar.classList.add('bi','bi-pencil-fill','icono-editar');
        editar.addEventListener('click', editarTarea);

        // ELIMINAR
        let eliminar = document.createElement('i');
        eliminar.classList.add('bi','bi-trash3-fill','icono-eliminar');
        eliminar.addEventListener('click', eliminarTarea);

        iconos.append(completar, editar, eliminar);
        listaDeTarea.appendChild(tareaNueva);

        input.value = '';
    } else {
        alert('Por favor ingresa una tarea.');
    }
}

function completarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    tarea.classList.toggle('completada');
}

function eliminarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    tarea.remove();
}

function editarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    let texto = tarea.querySelector('p');

    // No permitir editar tareas completadas
    if(tarea.classList.contains('completada')) return;

    let inputEditar = document.createElement('input');
    inputEditar.type = 'text';
    inputEditar.value = texto.innerText;
    inputEditar.style.width = '60%';

    tarea.replaceChild(inputEditar, texto);
    inputEditar.focus();

    inputEditar.addEventListener('keydown', (e) => {
        if(e.key === 'Enter'){
            guardarEdicion(tarea, inputEditar);
        }
    });

    inputEditar.addEventListener('blur', () => {
        guardarEdicion(tarea, inputEditar);
    });
}

function guardarEdicion(tarea, inputEditar){
    let textoNuevo = document.createElement('p');
    textoNuevo.innerText = inputEditar.value.trim() || 'Tarea sin nombre';
    tarea.replaceChild(textoNuevo, inputEditar);
}

boton.addEventListener('click', agregarTarea);

input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
        agregarTarea();
    }
});
