// Open or close the main navigation menu on small screens.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after a visitor chooses a section.
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Show a demo message for login. This site does not have account storage.
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  const loginMessage = document.getElementById("loginMessage");
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loginMessage.textContent = "This demo form is ready. Connect an account service to enable sign-in.";
    loginMessage.classList.add("is-visible");
  });

  const forgotPassword = document.getElementById("forgotPassword");
  forgotPassword.addEventListener("click", (event) => {
    event.preventDefault();
    loginMessage.textContent = "Password reset will be available after an account service is connected.";
    loginMessage.classList.add("is-visible");
  });
}

// Show a demo message after a visitor fills out registration.
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  const registerMessage = document.getElementById("registerMessage");
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    registerMessage.textContent = "Thanks for your interest! Connect an account service to save a registration.";
    registerMessage.classList.add("is-visible");
  });
}

