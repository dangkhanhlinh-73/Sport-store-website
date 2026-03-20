let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const cartBtn = document.getElementById("cart");
  if (cartBtn) {
    cartBtn.innerHTML = `<i class="fa fa-shopping-basket"></i> Giỏ Hàng (${totalQty})`;
  }
}

function addToCart(name, price, img) {
  const product = cart.find(item => item.name === name);
  if (product) {
    product.quantity += 1;
  } else {
    cart.push({ name, price, img, quantity: 1 });
  }
  saveCart();
  alert(`✅ Đã thêm "${name}" vào giỏ hàng!`);
}

function showCartPopup() {
  let popup = document.createElement("div");
  popup.classList.add("cart-popup");

  let listItems = "";
  if (cart.length === 0) {
    listItems = "<li>Giỏ hàng trống!</li>";
  } else {
    listItems = cart.map((item, index) => `
      <li>
        <img src="${item.img}" alt="${item.name}" width="50">
        <span>${item.name}</span>
        <span>${item.price.toLocaleString()}đ</span>
        <span>x${item.quantity}</span>
        <button data-index="${index}" class="remove-item">❌</button>
      </li>
    `).join("");
  }

  popup.innerHTML = `
    <div class="cart-content">
      <h2>🛒 Giỏ Hàng</h2>
      <ul class="cart-items">${listItems}</ul>
      <p><b>Tổng:</b> ${cart.reduce((sum, p) => sum + p.price * p.quantity, 0).toLocaleString()}đ</p>
      <button id="checkout">💳 Thanh toán</button>
      <button id="clear-cart">🗑 Xóa tất cả</button>
      <button id="close-cart">Đóng</button>
    </div>
  `;
  document.body.appendChild(popup);

  document.getElementById("close-cart").addEventListener("click", () => popup.remove());

  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      cart.splice(index, 1);
      saveCart();
      popup.remove();
      showCartPopup();
    });
  });

  document.getElementById("clear-cart").addEventListener("click", () => {
    if (confirm("Xóa toàn bộ giỏ hàng?")) {
      cart = [];
      saveCart();
      popup.remove();
    }
  });

  document.getElementById("checkout").addEventListener("click", () => {
    saveCart();
    window.location.href = "checkout.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  document.querySelectorAll(".btn-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.querySelector("h3").innerText.trim();
      const priceText = card.querySelector(".price").innerText.replace(/[^\d]/g, "");
      const price = parseInt(priceText, 10);
      const img = card.querySelector("img").getAttribute("src");

      if (name && !isNaN(price) && img) {
        addToCart(name, price, img);
      }
    });
  });

  const cartBtn = document.getElementById("cart");
  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      showCartPopup();
    });
  }
});
