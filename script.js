const products = [
  { id: 1, name: "T-Shirt", price: 499, category: "clothing" },
  { id: 2, name: "Jeans", price: 1299, category: "clothing" },
  { id: 3, name: "Shoes", price: 1999, category: "clothing" },
  { id: 4, name: "Jacket", price: 2499, category: "clothing" },

  { id: 5, name: "Headphones", price: 1499, category: "electronics" },
  { id: 6, name: "Smart Watch", price: 2999, category: "electronics" },
  { id: 7, name: "Bluetooth Speaker", price: 1799, category: "electronics" },
  { id: 8, name: "Keyboard", price: 999, category: "electronics" },

  { id: 9, name: "Backpack", price: 899, category: "accessories" },
  { id: 10, name: "Wallet", price: 499, category: "accessories" },
  { id: 11, name: "Sunglasses", price: 799, category: "accessories" },
  { id: 12, name: "Cap", price: 299, category: "accessories" }
];

let cartCount = 0;
let wishlist = [];

const productList = document.getElementById("productList");

function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://via.placeholder.com/200" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button class="cart-btn" onclick="addToCart()">Add to Cart</button>
      <button class="wish-btn" onclick="toggleWishlist(${p.id}, this)">♡ Wishlist</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    btn.classList.remove("active");
    btn.innerText = "♡ Wishlist";
  } else {
    wishlist.push(id);
    btn.classList.add("active");
    btn.innerText = "✔ Liked";
  }
  document.getElementById("wishCount").innerText = wishlist.length;
  console.log("Wishlist:", wishlist);
}

// Initial render
renderProducts(products);

// Search
document.getElementById("search").addEventListener("input", function () {
  const val = this.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(val));
  renderProducts(filtered);
});

// Filter
document.getElementById("filter").addEventListener("change", function () {
  const cat = this.value;
  const filtered = cat === "all" ? products : products.filter(p => p.category === cat);
  renderProducts(filtered);
});
