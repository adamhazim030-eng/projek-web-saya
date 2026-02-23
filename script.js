// script.js
const button = document.getElementById("clickBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "Terima kasih kerana klik butang!";
  message.style.color = "#4CAF50";
});