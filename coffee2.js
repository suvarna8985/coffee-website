// Sample menu items
const menu = [
  {
    name: "Espresso",
    price: 2.5,
    image: "Espresso.jpeg"
  },
  {
    name: "Cappuccino",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772"
  },
  {
    name: "Latte",
    price: 3.0,
    image: "Latte.jpeg"
  },
  {
    name: "Mocha",
    price: 3.8,
    image: "Mocha.jpeg"
  }
];

let total = 0;

// Dynamically add menu cards
const container = document.getElementById("menu-items");
menu.forEach((item, index) => {
  const col = document.createElement("div");
  col.className = "col-md-3 mb-4";
  col.innerHTML = `
    <div class="card h-100">
      <img src="${item.image}" class="card-img-top" alt="${item.name}">
      <div class="card-body text-center">
        <h5 class="card-title">${item.name}</h5>
        <p class="card-text">$${item.price.toFixed(2)}</p>
        <button class="btn btn-success add-btn" data-price="${item.price}">Add to Cart</button>
      </div>
    </div>
  `;
  container.appendChild(col);
});

// Handle add to cart
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-btn")) {
    const price = parseFloat(e.target.getAttribute("data-price"));
    total += price;
    document.getElementById("cart-total").textContent = total.toFixed(2);
  }
});
