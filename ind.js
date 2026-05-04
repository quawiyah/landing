// Get saved cart count from localStorage or set to 0
let cartCount = localStorage.getItem("cartCount")
  ? parseInt(localStorage.getItem("cartCount"))
  : 0;

// Select elements
const cartDisplay = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-to-cart");

// Show initial count
cartDisplay.textContent = cartCount;

// Add click event to each button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartDisplay.textContent = cartCount;

    // Save to localStorage
    localStorage.setItem("cartCount", cartCount);
  });
});
