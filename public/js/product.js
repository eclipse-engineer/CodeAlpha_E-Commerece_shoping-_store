const id = new URLSearchParams(window.location.search).get('id');
const box = document.getElementById('detail');

async function loadProduct() {
  try {
    const p = await api('/products/' + id);

    box.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="text">
        <p class="category">${p.category}</p>
        <h1>${p.name}</h1>
        <p class="price">₹${p.price}</p>
        <p>${p.description}</p>
        <p style="margin: 10px 0;">${p.stock > 0 ? 'In stock: ' + p.stock : 'Out of stock'}</p>
        <input type="number" id="qty" value="1" min="1" max="${p.stock}">
        <button class="btn" id="add-btn" ${p.stock === 0 ? 'disabled' : ''}>Add to Cart</button>
      </div>`;

    document.getElementById('add-btn').addEventListener('click', () => {
      const qty = parseInt(document.getElementById('qty').value) || 1;
      addToCart(p, qty);
      alert('Added to cart');
    });
  } catch (err) {
    box.innerHTML = '<p class="empty">Product not found</p>';
  }
}

loadProduct();