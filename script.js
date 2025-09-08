// script.js

// Toggle Navbar for Mobile

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

// Contact Form Submission (basic demo)

const form = document.getElementById("contact-form");

const status = document.getElementById("form-status");

form.addEventListener("submit", function (e) {

  e.preventDefault(); // stop page refresh

  // Simple feedback message

  status.textContent = "Thank you! Your message has been sent.";

  status.style.color = "green";

  // Reset form

  form.reset();

  // Remove message after 3 seconds

  setTimeout(() => {

    status.textContent = "";

  }, 3000);

});