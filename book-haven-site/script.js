// Subscribe button alert (all pages)
const subscribeButton = document.getElementById("subscribe-btn");

if (subscribeButton) {
  subscribeButton.addEventListener("click", function () {
    alert("Thank you for subscribing.");
  });
}

// Contact form submit button (about page) - localStorage
const contactSubmitButton = document.getElementById("contact-submit");

if (contactSubmitButton) {
  contactSubmitButton.addEventListener("click", function () {

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    // Store in localStorage
    const contactData = {
      name: name,
      email: email,
      phone: phone,
      message: message
    };

    localStorage.setItem("contactForm", JSON.stringify(contactData));

    alert("Thank you for your message.");
  });
}

// Contact form clear button (about page)
const contactClearButton = document.getElementById("contact-clear");

if (contactClearButton) {
  contactClearButton.addEventListener("click", function () {
    alert("Form cleared.");
  });
}

// Gallery Cart Storage

function getCart() {
  const cartString = sessionStorage.getItem("cart");
  if (cartString) {
    return JSON.parse(cartString);
  }
  return [];
}

function saveCart(cart) {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart() {
  const cartOutput = document.getElementById("cart-output");
  const cart = getCart();

  if (!cartOutput) return;

  if (cart.length === 0) {
    cartOutput.textContent = "Your cart is empty.";
    return;
  }

  cartOutput.textContent = "Items in your cart: " + cart.join(", ");
}

// Add to Cart buttons
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const td = button.closest("td");
    const strongTag = td ? td.querySelector("strong") : null;

    const itemName = strongTag ? strongTag.textContent : "Unknown item";

    const cart = getCart();
    cart.push(itemName);
    saveCart(cart);

    alert("Item added to the cart.");
  });
});

// View Cart button
const viewCartBtn = document.getElementById("view-cart");

if (viewCartBtn) {
  viewCartBtn.addEventListener("click", function () {
    displayCart();
    alert("Cart displayed below.");
  });
}

// Clear Cart button
const clearCartBtn = document.getElementById("clear-cart");

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", function () {
    sessionStorage.removeItem("cart");
    displayCart();
    alert("Cart cleared.");
  });
}

// Process Order button
const processOrderBtn = document.getElementById("process-order");

if (processOrderBtn) {
  processOrderBtn.addEventListener("click", function () {
    sessionStorage.removeItem("cart");
    displayCart();
    alert("Thank you for your order.");
  });
}

// Show cart state on page load
displayCart();
