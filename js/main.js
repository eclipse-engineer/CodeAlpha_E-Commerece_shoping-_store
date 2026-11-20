function getUser() {
  return JSON.parse(localStorage.getItem('user') || 'null');
}

function getToken() {
  return localStorage.getItem('token');
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  showNavbar();
}

function addToCart(product, qty) {
  const cart = getCart();
  const existing = cart.find((item) => item.productId === product._id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty,
    });
  }
  saveCart(cart);
}

async function api(url, method = 'GET', body = null) {
  const options = { method, headers: { 'Content-Type': 'application/json' } };

  if (getToken()) {
    options.headers.Authorization = 'Bearer ' + getToken();
  }
  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch('/api' + url, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

function showMessage(id, text, type) {
  const box = document.getElementById(id);
  box.textContent = text;
  box.className = 'message ' + type;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function showNavbar() {
  const user = getUser();
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);

  let links = `
    <a href="index.html">Home</a>
    <a href="cart.html">Cart (${count})</a>
  `;

  if (user) {
    links += `
      <a href="orders.html">My Orders</a>
      <span class="user-name">Hi, ${user.name}</span>
      <button id="logout-btn" onclick="logout()">Logout</button>
    `;
  } else {
    links += `
      <a href="login.html">Login</a>
      <a href="register.html">Register</a>
    `;
  }

  document.getElementById('navbar').innerHTML = `
    <a class="logo" href="index.html">ShopEasy</a>
    <nav>${links}</nav>
  `;
}

showNavbar();