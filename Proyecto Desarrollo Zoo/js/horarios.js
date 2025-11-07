const eventosPorDia = {
      1: { horario: "10:00 - 18:00", eventos: ["Apertura del mes", "Visita guiada"] },
      5: { horario: "11:00 - 17:00", eventos: ["Charla sobre felinos"] },
      9: { horario: "09:30 - 16:30", eventos: ["Alimentación de aves", "Taller de conservación"] },
      12: { horario: "09:00 - 19:00", eventos: ["Taller infantil", "Show de aves"] },
      20: { horario: "10:00 - 16:00", eventos: ["Día de los reptiles"] },
      25: { horario: "12:00 - 18:00", eventos: ["Exhibición de mamíferos marinos"] },
    };

    function generarCalendario() {
      const hoy = new Date();
      const mes = hoy.getMonth(); // 0 = enero
      const año = hoy.getFullYear();
      const nombreMes = hoy.toLocaleString('es-ES', { month: 'long' });
      const diasEnMes = new Date(año, mes + 1, 0).getDate();

      document.getElementById("titulo-mes").textContent =
        `${nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1)} ${año}`;

      const contenedorDias = document.getElementById("dias-mes");
      contenedorDias.innerHTML = "";

      for (let dia = 1; dia <= diasEnMes; dia++) {
        const boton = document.createElement("button");
        boton.textContent = dia;
        boton.onclick = () => mostrarInfoDia(dia);

        // 🔹 Marca visualmente el día actual
        const hoyDia = new Date().getDate();
        if (dia === hoyDia) boton.classList.add("hoy");

        contenedorDias.appendChild(boton);
      }
    }

    function mostrarInfoDia(dia) {
      const info = eventosPorDia[dia];
      document.getElementById("titulo-dia").textContent = `Día ${dia}`;
      const panel = document.getElementById("panel-eventos");
      panel.classList.remove("oculto");

      if (info) {
        document.getElementById("horario-dia").textContent = "Horario: " + info.horario;
        const lista = document.getElementById("eventos-dia");
        lista.innerHTML = "";
        info.eventos.forEach(evento => {
          const li = document.createElement("li");
          li.textContent = evento;
          lista.appendChild(li);
        });
      } else {
        document.getElementById("horario-dia").textContent = "Sin eventos programados.";
        document.getElementById("eventos-dia").innerHTML = "";
      }
    }

    generarCalendario();

    // 🔹 Muestra automáticamente el día actual al cargar
    const diaActual = new Date().getDate();
    mostrarInfoDia(diaActual);