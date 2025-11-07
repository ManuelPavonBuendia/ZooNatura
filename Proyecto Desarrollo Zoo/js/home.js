const enlaces = document.querySelectorAll('.nav-novedades a');
        const bloques = document.querySelectorAll('.bloque');

        enlaces.forEach(enlace => {
            enlace.addEventListener('click', () => {
                enlaces.forEach(a => a.classList.remove('active'));
                enlace.classList.add('active');

                bloques.forEach(bloque => bloque.classList.remove('activo'));
                const id = enlace.getAttribute('data-target');
                document.getElementById(id).classList.add('activo');
            });
        });