const mainImage = document.getElementById("mainImage");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const description = document.getElementById("description");

document.querySelectorAll(".thumbs img").forEach(thumb => {
  thumb.addEventListener("click", () => {
  
    mainImage.src = thumb.dataset.src;

    productName.textContent = thumb.dataset.name;
    productPrice.textContent = thumb.dataset.price;
    description.textContent = thumb.dataset.desc;
  });
});

// ========================
// Quantity Controls
// ========================
const qtyInput = document.getElementById("qty");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

increaseBtn.addEventListener("click", () => {
  qtyInput.value = parseInt(qtyInput.value) + 1;
});

decreaseBtn.addEventListener("click", () => {
  if (parseInt(qtyInput.value) > 1) {
    qtyInput.value = parseInt(qtyInput.value) - 1;
  }
});

// ========================
// Add to Cart Notification
// ========================
const addToCartBtn = document.getElementById("addToCart");
const notification = document.getElementById("notification");

addToCartBtn.addEventListener("click", () => {
  showNotification(productName.textContent + " added to cart!");
});

function showNotification(message) {
  notification.textContent = message;
  notification.className = "notification show";

  setTimeout(() => {
    notification.className = "notification";
  }, 3000);
}
