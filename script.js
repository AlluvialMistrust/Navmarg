// Simple example: scroll to products when "Go to SHOP" is clicked.
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("goToShopBtn");
  const productsSection = document.getElementById("products");

  if (btn && productsSection) {
    btn.addEventListener("click", () => {
      productsSection.scrollIntoView({ behavior: "smooth" });
    });
  }
});
