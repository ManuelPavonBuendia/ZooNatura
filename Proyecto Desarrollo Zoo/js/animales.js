const animales = document.querySelectorAll('.animal');
    const modal = document.getElementById('modal-animal');
    const modalImg = document.getElementById('modal-img');
    const modalNombre = document.getElementById('modal-nombre');
    const modalDescripcion = document.getElementById('modal-descripcion');
    const cerrar = document.querySelector('.cerrar');
    const audio = document.getElementById('audio-animal');

    animales.forEach(animal => {
      animal.addEventListener('click', () => {
        // Mostrar contenido del animal
        modalImg.src = animal.getAttribute('data-img');
        modalNombre.textContent = animal.getAttribute('data-nombre');
        modalDescripcion.textContent = animal.getAttribute('data-descripcion');

        // Reproducir audio
        const audioSrc = animal.getAttribute('data-audio');
        if (audioSrc) {
          audio.src = audioSrc;
          audio.play();
        }

        // Mostrar modal
        modal.style.display = 'flex';
      });
    });

    cerrar.addEventListener('click', () => {
      modal.style.display = 'none';
      audio.pause();
      audio.currentTime = 0;
    });

    window.addEventListener('click', e => {
      if (e.target === modal) {
        modal.style.display = 'none';
        audio.pause();
        audio.currentTime = 0;
      }
    });