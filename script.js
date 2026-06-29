document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const message = document.getElementById("message");
  message.textContent = "Registration submitted successfully!";
  message.style.color = "#4da6ff";

  this.reset();
});
