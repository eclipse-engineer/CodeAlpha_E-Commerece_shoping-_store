const list = document.getElementById('order-list');

async function loadOrders() {
  if (!getToken()) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const orders = await api('/orders');

    if (orders.length === 0) {
      list.innerHTML = '<p class="empty">You have not placed any orders yet.</p>';
      return;
    }

    list.innerHTML = orders
      .map(
        (o) => `
        <div class="order">
          <div class="top">
            <span>Order #${o._id.slice(-6).toUpperCase()}</span>
            <span>${new Date(o.createdAt).toLocaleDateString()}</span>
            <span class="status">${o.status}</span>
          </div>
          ${o.items.map((i) => `<p>${i.name} x ${i.qty} - ₹${i.price * i.qty}</p>`).join('')}
          <p style="margin-top:8px"><strong>Total: ₹${o.total}</strong></p>
          <p style="font-size:14px;color:#555">Deliver to: ${o.address}</p>
        </div>`
      )
      .join('');
  } catch (err) {
    list.innerHTML = '<p class="empty">' + err.message + '</p>';
  }
}

loadOrders();