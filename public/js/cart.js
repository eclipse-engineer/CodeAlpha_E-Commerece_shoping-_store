const cartList = document.getElementById('cart-list');
const summary = document.getElementById('summary');

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartList.innerHTML = '<p class="empty">Your cart is empty. <a href="index.html" style="color:#2563eb">Go shopping</a></p>';
    summary.style.display = 'none';
    return;
  }

  summary.style.display = 'block';

  cartList.innerHTML = cart
    .map(
      (item, i) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}">
        <div class="name">
          <strong>${item.name}</strong><br>
          <span class="price">₹${item.price}</span>
        </div>
        <input type="number" min="1" value="${item.qty}" onchange="changeQty(${i}, this.value)">
        <strong>₹${item.price * item.qty}</strong>
        <button class="btn btn-red" onclick="removeItem(${i})">Remove</button>
      </div>`
    )
    .join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('total').textContent = total;
}

function changeQty(index, value) {
  const cart = getCart();
  cart[index].qty = Math.max(1, parseInt(value) || 1);
  saveCart(cart);
  renderCart();
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

async function placeOrder() {
  if (!getToken()) {
    alert('Please login to place an order');
    window.location.href = 'login.html';
    return;
  }

  const address = document.getElementById('address').value.trim();
  if (!address) {
    showMessage('msg', 'Please enter your delivery address', 'error');
    return;
  }

  const items = getCart().map((item) => ({ productId: item.productId, qty: item.qty }));

  try {
    await api('/orders', 'POST', { items, address });
    saveCart([]);
    alert('Order placed successfully!');
    window.location.href = 'orders.html';
  } catch (err) {
    showMessage('msg', err.message, 'error');
  }
}

document.getElementById('order-btn').addEventListener('click', placeOrder);
renderCart();