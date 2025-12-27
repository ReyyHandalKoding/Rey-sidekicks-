let cart = [];

function fetchItems() {
  fetch("http://localhost:3000/items")
    .then(res => res.json())
    .then(items => {
      const store = document.getElementById("store");
      store.innerHTML = "";
      items.forEach(item => {
        store.innerHTML += `
          <div class="card">
            <h3>${item.name}</h3>
            <p>Rp${item.price.toLocaleString()}</p>
            <button onclick="addToCart(${item.id})">Beli</button>
          </div>
        `;
      });
    });
}

function addToCart(id) {
  fetch(`http://localhost:3000/items/${id}`)
    .then(res => res.json())
    .then(item => {
      cart.push(item);
      renderCart();
    });
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  let total = 0;
  cartItems.innerHTML = "";
  cart.forEach(item => {
    total += item.price;
    cartItems.innerHTML += `<li>${item.name} - Rp${item.price.toLocaleString()}</li>`;
  });
  document.getElementById("total").innerText = `Total: Rp${total.toLocaleString()}`;
}

function checkout() {
  if (!cart.length) return alert("Keranjang kosong 😤");
  fetch("http://localhost:3000/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: cart })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    cart = [];
    renderCart();
  });
}

fetchItems();