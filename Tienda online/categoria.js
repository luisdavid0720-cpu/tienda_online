const buttons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".producto");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      products.forEach(product => {
        const categoria = product.dataset.category;
        product.style.display = (filter === "all" || categoria === filter) ? "block" : "none";
      });
    });
  });

  
  const buyButtons = document.querySelectorAll(".btn-comprar");

 buyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const nombre = btn.dataset.nombre;
    const precio = parseInt(btn.dataset.precio);
    const imagen = btn.dataset.imagen;

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({nombre, precio, imagen, cantidad: 1});

    localStorage.setItem("carrito", JSON.stringify(carrito));

    
    mostrarMensaje(`${nombre} agregado al carrito`);
  });
});

function mostrarMensaje(texto) {
  const mensaje = document.createElement("div");
  mensaje.className = "mensaje-agregado";
  mensaje.textContent = texto;
  document.body.appendChild(mensaje);

  setTimeout(() => {
    mensaje.remove();
  }, 2000);
}
async function getProducts() {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log("Productos:", data);
  return data;
}

async function addProduct(product) {
  const response = await fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  const data = await response.json();
  console.log("Producto creado:", data);
  return data;
}

async function updateProduct(id, product) {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  const data = await response.json();
  console.log("Producto actualizado:", data);
  return data;
}

async function deleteProduct(id) {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();
  console.log("Producto eliminado:", data);
  return data;
}
