const MODO_ESTRICTO = false;

function login() {
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();

  if (user === "" || pass === "") {
    alert("Debes escribir usuario y contraseña");
    return;
  }

  if (MODO_ESTRICTO) {
    if (user === "admin" && pass === "1234") {
      _loguearYRedirigir(user);
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  } else {
    _loguearYRedirigir(user);
  }
}

function _loguearYRedirigir(username) {
  localStorage.setItem("logueado", "true");
  localStorage.setItem("usuario", username);
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("logueado");
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
}

function protegerPagina() {
  if (localStorage.getItem("logueado") !== "true") {
    window.location.href = "login.html";
  }
}

function mostrarSaludo() {
  const cont = document.getElementById("saludoUsuario");
  const usuario = localStorage.getItem("usuario") || "Usuario";

  if (cont) {
    cont.textContent = `Bienvenido, ${usuario}!`;
  }
}

async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.log("Productos:", data);
    return data;
  } catch (error) {
    console.error("Error al obtener productos:", error);
  }
}

async function addProduct(product) {
  try {
    const response = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    const data = await response.json();
    console.log("Producto creado:", data);
    return data;
  } catch (error) {
    console.error("Error al crear producto:", error);
  }
}

async function updateProduct(id, product) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    const data = await response.json();
    console.log("Producto actualizado:", data);
    return data;
  } catch (error) {
    console.error("Error al actualizar producto:", error);
  }
}

async function deleteProduct(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();
    console.log("Producto eliminado:", data);
    return data;
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}
