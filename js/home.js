const grid = document.getElementById('product-grid');

async function loadProducts(search = '') {
  try {
    const products = await api('/products?search=' + encodeURIComponent(search));

    if (products.length === 0) {
      grid.innerHTML = '<p class="empty">No products found</p>';
      return;
    }

    grid.innerHTML = products
      .map(
        (p) => `
        <div class="card">
          <a href="product.html?id=${p._id}">
            <img src="${p.image}" alt="${p.name}">
          </a>
          <div class="info">
            <h3><a href="product.html?id=${p._id}">${p.name}</a></h3>
            <p class="price">₹${p.price}</p>
            <button class="btn" onclick="quickAdd('${p._id}')">Add to Cart</button>
          </div>
        </div>`
      )
      .join('');
  } catch (err) {
    grid.innerHTML = '<p class="empty">Could not load products. Is the server running?</p>';
  }
}

async function quickAdd(id) {
  const product = await api('/products/' + id);
  addToCart(product, 1);
  alert(product.name + ' added to cart');
}

document.getElementById('search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  loadProducts(document.getElementById('search-input').value);
});

loadProducts();