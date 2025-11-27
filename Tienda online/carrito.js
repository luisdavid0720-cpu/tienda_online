let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  function renderCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach((prod, i) => {
      lista.innerHTML += `
        <div class="producto">
          <img src="${prod.imagen}" alt="${prod.nombre}">
          <div class="info">
            <h4>${prod.nombre}</h4>
            <p>Precio: COP ${prod.precio.toLocaleString("es-CO")}</p>
          </div>
          <div class="contador">
            <button onclick="cambiarCantidad(${i}, -1)">-</button>
            <span>${prod.cantidad}</span>
            <button onclick="cambiarCantidad(${i}, 1)">+</button>
          </div>
          <button class="eliminar" onclick="eliminarProducto(${i})">Eliminar</button>
        </div>
      `;
    });

    actualizarTotales();
  }

  function cambiarCantidad(i, valor) {
    carrito[i].cantidad += valor;
    if (carrito[i].cantidad <= 0) carrito.splice(i, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
  }

  function eliminarProducto(i) {
    carrito.splice(i, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
  }

  function actualizarTotales() {
    const subtotal = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    document.getElementById("subtotal").textContent = subtotal.toLocaleString("es-CO");
    document.getElementById("total").textContent = (subtotal + 5000).toLocaleString("es-CO");
  }

  renderCarrito();
  document.querySelector(".btn-pagar").addEventListener("click", () => {
  window.location.href = "index.html";
});