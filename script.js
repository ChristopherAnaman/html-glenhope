const basket = [];
const count = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");

function updateBasket() {
  count.textContent = basket.reduce((total, item) => total + item.qty, 0);
  const cartItems = document.getElementById("cartItems");
  if (basket.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your basket is empty. Add products to prepare an enquiry.</p>';
    return;
  }
  cartItems.innerHTML = basket.map(item => `
    <div class="cart-line">
      <div><strong>${item.name}</strong><small>Quantity: ${item.qty}</small></div>
      <button class="remove-item" data-remove="${item.name}">Remove</button>
    </div>`).join("");
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const name = addButton.dataset.add;
    const existing = basket.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else basket.push({ name, qty: 1 });
    updateBasket();
    const originalText = addButton.textContent;
    addButton.textContent = "Added ✓";
    setTimeout(() => addButton.textContent = originalText, 900);
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const index = basket.findIndex(item => item.name === removeButton.dataset.remove);
    if (index !== -1) basket.splice(index, 1);
    updateBasket();
  }

  const packageLink = event.target.closest("[data-package]");
  if (packageLink) {
    document.getElementById("serviceSelect").value = "Local bar event package";
    document.getElementById("packageInput").value = packageLink.dataset.package;
  }
});

document.getElementById("cartOpen").addEventListener("click", () => cartOverlay.classList.add("open"));
document.getElementById("cartClose").addEventListener("click", () => cartOverlay.classList.remove("open"));
cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) cartOverlay.classList.remove("open");
});

document.getElementById("sendBasket").addEventListener("click", () => {
  if (basket.length === 0) {
    alert("Please add at least one product to your enquiry basket.");
    return;
  }
  const selection = basket.map(item => `${item.name} x ${item.qty}`).join(", ");
  document.getElementById("detailsInput").value = `I would like to enquire about: ${selection}. Please confirm availability and prices.`;
  document.getElementById("serviceSelect").value = "General enquiry";
  cartOverlay.classList.remove("open");
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const message = [
    "Hello Glenhope Catering Services, I would like to make an enquiry.",
    `Name: ${formData.get("name")}`,
    `Phone: ${formData.get("phone")}`,
    `Service: ${formData.get("service")}`,
    `Date: ${formData.get("date") || "Not specified"}`,
    `Guests / quantity: ${formData.get("quantity") || "Not specified"}`,
    `Package or cake size: ${formData.get("package") || "Not specified"}`,
    `Details: ${formData.get("details") || "Not specified"}`
  ].join("\n");
  const encodedMessage = encodeURIComponent(message);
  document.getElementById("formMessage").innerHTML = `Your enquiry is ready. <a class="text-link" target="_blank" rel="noopener" href="https://wa.me/233543361515?text=${encodedMessage}">Send through WhatsApp ↗</a> or <a class="text-link" href="mailto:mansahgray11@gmail.com?subject=Glenhope%20Enquiry&body=${encodedMessage}">email Glenhope ↗</a>.`;
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
