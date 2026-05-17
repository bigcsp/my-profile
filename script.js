// Find the button and the message box
let button = document.getElementById("myButton");
let message = document.getElementById("message");

// When the button is clicked
button.addEventListener("click", function() {

  // Show the message by removing the hidden class
  message.classList.remove("hidden");

  // Change the button text
  button.textContent = "Message sent ✓";

  // Change the button colour to green
  button.style.background = "#16a34a";

});
// Find the toggle button
let toggleBtn = document.getElementById("toggleMode");

// When it is clicked
toggleBtn.addEventListener("click", function() {

  // Add or remove the "dark" class on the body
  document.body.classList.toggle("dark");

  // Change the button text depending on the mode
  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light mode";
  } else {
    toggleBtn.textContent = "🌙 Dark mode";
  }

});