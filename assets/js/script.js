// script.js

// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Select the "Fill the Form" button
  const formButton = document.querySelector("a[href*='docs.google.com']");

  // Add click event listener
  formButton.addEventListener("click", () => {
    console.log("Form button clicked! User is redirected to Google Form.");

    // Optional: You can show a message to the user
    alert("Thank you! You are being redirected to the form.");
  });
});