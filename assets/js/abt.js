// Simple example JS to show separation of concerns.
// Toggle a class on the body when the menu button is clicked.

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const chatButton = document.getElementById("chatButton");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      document.body.classList.toggle("nav-open");
      console.log("Menu toggled");
    });
  }

  if (chatButton) {
    chatButton.addEventListener("click", () => {
      alert("Chat button clicked (hook this to your real chat widget).");
    });
  }
});
