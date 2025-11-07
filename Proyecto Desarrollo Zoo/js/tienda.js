let totalCesta = 0;
  let cantidadProductos = 0;
  let productosEnCesta = {};
  let cestaAbierta = false;

  // 🛒 Mostrar/Ocultar la cesta
  function toggleCesta() {
    const Cesta = document.getElementById('Cesta');
    const body = document.body;
    cestaAbierta = !cestaAbierta;

    if (cestaAbierta) {
      body.classList.add('cesta-abierta');
      Cesta.style.left = '0';
    } else {
      body.classList.remove('cesta-abierta');
      Cesta.style.left = '-330px';
    }
  }

  function cerrarCesta() {
    const Cesta = document.getElementById('Cesta');
    const body = document.body;
    cestaAbierta = false;
    body.classList.remove('cesta-abierta');
    Cesta.style.left = '-330px';
  }

  // 🧾 Mostrar el formulario de compra
  function mostrarFormularioOverlay() {
    const overlay = document.getElementById('formulario-overlay');
    overlay.style.display = 'block';
  }

  // 🔢 Solo permitir números
  function soloNumeros(e) {
    var key = e.which || e.keyCode;
    return (key >= 48 && key <= 57);
  }

  // 🪪 Controlar entrada de DNI
  var dniInput = document.getElementById("dniInput");
  dniInput.addEventListener("input", function (event) {
    dniInput.value = dniInput.value.toUpperCase();
    var value = dniInput.value;
    if (!value.match(/^\d{0,8}[A-Z]?$/)) {
      dniInput.value = value.slice(0, -1);
    }
  });

  // ❌ Cerrar formulario
  function cerrarFormulario() {
    var formularioOverlay = document.getElementById("formulario-overlay");
    formularioOverlay.style.display = "none";
  }

  // ✅ Validar formulario antes de enviar
  function validarFormulario() {
    const nombre = document.querySelector('input[placeholder="Nombre y Apellidos"]').value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const direccion = document.querySelector('input[placeholder="Dirección"]').value.trim();
    const cp = document.querySelector('input[placeholder="CP"]').value.trim();
    const localidad = document.querySelector('input[placeholder="Localidad"]').value.trim();
    const provincia = document.querySelector('input[placeholder="Provincia"]').value.trim();
    const dni = document.getElementById("dniInput").value.trim();

    if (!nombre || !telefono || !email || !direccion || !cp || !localidad || !provincia || !dni) {
      alert("Por favor, completa todos los campos antes de continuar");
      return false;
    }

    const telefonoRegex = /^[0-9]{9}$/;
    if (!telefonoRegex.test(telefono)) {
      alert("El número de teléfono debe tener 9 dígitos 📞");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Introduce un correo electrónico válido 📧");
      return false;
    }

    const cpRegex = /^[0-9]{5}$/;
    if (!cpRegex.test(cp)) {
      alert("El código postal debe tener 5 números 🏙️");
      return false;
    }

    const dniRegex = /^\d{8}[A-Z]$/;
    if (!dniRegex.test(dni)) {
      alert("El DNI debe tener 8 números y una letra en mayúscula (Ej: 12345678A) 🪪");
      return false;
    }

    alert("✅ Formulario validado correctamente. Ahora puedes enviar tu compra.");
    return true;
  }

  // 🚀 Enviar formulario solo si pasa validación
  function enviarFormulario() {
    if (validarFormulario()) {
      alert("¡Su compra se ha realizado con éxito! 🛍️");
      cerrarFormulario();
    }
  }

  // 🛍️ Agregar producto al carrito
  function agregarAlCarrito(nombre, precio, imagenURL) {
    const contenidoCesta = document.getElementById('contenidoCesta');
    const totalCestaSpan = document.getElementById('totalCesta');

    if (productosEnCesta[nombre]) {
      productosEnCesta[nombre].cantidad++;
      productosEnCesta[nombre].totalPrecio += precio;
      productosEnCesta[nombre].elemento.querySelector('.cantidad').textContent = 'Cantidad: ' + productosEnCesta[nombre].cantidad;
      productosEnCesta[nombre].elemento.querySelector('.precio').textContent = 'Precio Total: ' + productosEnCesta[nombre].totalPrecio + '€';
    } else {
      const listItem = document.createElement('li');
      listItem.innerHTML = `
      <img src="${imagenURL}" alt="${nombre}" class="producto-imagen">
      <div class="nombre">${nombre}</div>
      <div class="cantidad">Cantidad: 1</div>
      <div class="precio">Precio Total: ${precio}€</div>
      <div class="accion-buttons">
        <button class="incrementar" onclick="incrementarCantidad('${nombre}', ${precio})">+</button>
        <button class="eliminar" onclick="eliminarDelCarrito('${nombre}', ${precio})">-</button>
        <button class="eliminarTodo" onclick="eliminarTodo('${nombre}', ${precio})">🗑️</button>
      </div>`;
      contenidoCesta.appendChild(listItem);

      productosEnCesta[nombre] = {
        cantidad: 1,
        totalPrecio: precio,
        elemento: listItem
      };
    }

    totalCesta += precio;
    cantidadProductos++;
    totalCestaSpan.textContent = `(${totalCesta}€ - ${cantidadProductos})`;
    actualizarTotalPrecioCesta();
  }

  // ➕ Incrementar cantidad
  function incrementarCantidad(nombre, precio) {
    cantidadProductos++;
    totalCesta += precio;
    productosEnCesta[nombre].cantidad++;
    productosEnCesta[nombre].totalPrecio += precio;
    productosEnCesta[nombre].elemento.querySelector('.cantidad').textContent = 'Cantidad: ' + productosEnCesta[nombre].cantidad;
    productosEnCesta[nombre].elemento.querySelector('.precio').textContent = 'Precio Total: ' + productosEnCesta[nombre].totalPrecio + '€';
    actualizarPrecioCantidadEnBotonCesta();
    actualizarTotalPrecioCesta();
  }

  // ➖ Eliminar una unidad del carrito
  function eliminarDelCarrito(nombre, precio) {
    if (productosEnCesta[nombre]) {
      cantidadProductos--;
      totalCesta -= precio;
      productosEnCesta[nombre].cantidad--;
      productosEnCesta[nombre].totalPrecio -= precio;

      if (productosEnCesta[nombre].cantidad === 0) {
        productosEnCesta[nombre].elemento.remove();
        delete productosEnCesta[nombre];
      } else {
        productosEnCesta[nombre].elemento.querySelector('.cantidad').textContent = 'Cantidad: ' + productosEnCesta[nombre].cantidad;
        productosEnCesta[nombre].elemento.querySelector('.precio').textContent = 'Precio Total: ' + productosEnCesta[nombre].totalPrecio + '€';
      }
      actualizarPrecioCantidadEnBotonCesta();
      actualizarTotalPrecioCesta();
    }
  }

  // 🗑️ Eliminar todos los productos de un tipo
  function eliminarTodo(nombre, precio) {
    if (productosEnCesta[nombre]) {
      cantidadProductos -= productosEnCesta[nombre].cantidad;
      totalCesta -= productosEnCesta[nombre].totalPrecio;
      productosEnCesta[nombre].elemento.remove();
      delete productosEnCesta[nombre];
      actualizarPrecioCantidadEnBotonCesta();
      actualizarTotalPrecioCesta();
    }
  }

  // 🔄 Actualizar totales
  function actualizarTotalPrecioCesta() {
    const totalPrecioCesta = document.getElementById('totalPrecioCesta');
    totalPrecioCesta.innerText = `Precio Total: ${totalCesta}€`;
  }

  function actualizarPrecioCantidadEnBotonCesta() {
    const totalCestaSpan = document.getElementById('totalCesta');
    totalCestaSpan.innerText = `(${totalCesta}€ - ${cantidadProductos})`;
  }

  // 🔝 Volver al principio
  function scrollToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  // 🔍 Buscar producto
  function goToSearch() {
    var query = document.getElementById('search-box').value.trim().toLowerCase();
    var productos = document.getElementsByClassName('product');
    var encontrado = false;

    for (var i = 0; i < productos.length; i++) {
      var producto = productos[i];
      var nombreProducto = producto.getElementsByTagName('h2')[0].innerText.trim().toLowerCase();

      if (nombreProducto.includes(query)) {
        encontrado = true;
        producto.scrollIntoView({ behavior: 'smooth', block: 'start' });
        producto.style.backgroundColor = '#70A4FF';
        setTimeout(function () {
          producto.style.backgroundColor = '';
        }, 2000);
        return;
      }
    }

    if (!encontrado) {
      alert("No se encontró ningún producto que coincida con la búsqueda.");
    }
  }

  // 🔐 Iniciar sesión
  function abrirSesion() {
    document.getElementById("sesionIni1").style.display = "block";
  }

  function cerrarVentana() {
    document.getElementById("sesionIni1").style.display = "none";
    return false;
  }

  function validarCredenciales() {
    var usuario = document.getElementById("usuario").value;
    var contraseña = document.getElementById("contraseña").value;

    var usuarioValido = "Alejandro";
    var contraseñaValida = "contraseña";

    if (usuario === usuarioValido && contraseña === contraseñaValida) {
      alert("Sesión iniciada correctamente ✅");
      document.getElementById("sesionIni1").style.display = "none";
      return false;
    } else {
      alert("Usuario o contraseña incorrectos ❌");
      return false;
    }
  }