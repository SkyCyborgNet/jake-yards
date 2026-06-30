/* ==========================================================================
   1. CONTROL DEL MENÚ MÓVIL (DESPLEGABLE)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const botonMenu = document.getElementById('boton-menu');
    const menuNavegacion = document.getElementById('menu-navegacion');

    if (botonMenu && menuNavegacion) {
        botonMenu.addEventListener('click', () => {
            // Alterna la clase 'mostrar' que definimos en responsivo.css
            menuNavegacion.classList.toggle('mostrar');
            
            // Cambia el icono visual del botón (Hamburguesa ☰ vs X)
            if (menuNavegacion.classList.contains('mostrar')) {
                botonMenu.innerHTML = '&#10006;'; // Símbolo de una X
                botonMenu.setAttribute('aria-label', 'Cerrar menú');
            } else {
                botonMenu.innerHTML = '&#9776;'; // Símbolo de Hamburguesa
                botonMenu.setAttribute('aria-label', 'Abrir menú');
            }
        });

        // Cierra el menú automáticamente si se hace clic fuera de él
        document.addEventListener('click', (evento) => {
            if (!menuNavegacion.contains(evento.target) && !botonMenu.contains(evento.target)) {
                menuNavegacion.classList.remove('mostrar');
                botonMenu.innerHTML = '&#9776;';
                botonMenu.setAttribute('aria-label', 'Abrir menú');
            }
        });
    }

    /* ==========================================================================
       2. VALIDACIÓN Y ENVÍO DEL FORMULARIO DE CONTACTO
       ========================================================================== */
    const formularioContacto = document.getElementById('form-contacto');

    if (formularioContacto) {
        formularioContacto.addEventListener('submit', (evento) => {
            // Detenemos el envío automático por defecto para validar primero
            evento.preventDefault();

            // Captura de campos
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            // Validación simple de longitud o patrones
            if (nombre.length < 3) {
                alert('Por favor, ingresa tu nombre completo.');
                return;
            }

            if (telefono.length < 8) {
                alert('Por favor, introduce un número de teléfono válido.');
                return;
            }

            if (mensaje.length < 10) {
                alert('Por favor, detalla un poco más tu proyecto para poder cotizar correctamente.');
                return;
            }

            // Simulación de envío exitoso (aquí integrarías el backend o servicio de email en el futuro)
            alert(`¡Gracias por contactarnos, ${nombre}! Hemos recibido tu solicitud sobre el servicio. Te llamaremos al número ${telefono} en menos de 24 horas.`);
            
            // Limpiar el formulario una vez enviado con éxito
            formularioContacto.reset();
        });
    }
});