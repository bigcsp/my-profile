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