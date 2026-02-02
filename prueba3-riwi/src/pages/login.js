/**
 * Login Page - Handles user authentication
 */
import { loadView } from "../router.js";
import { login } from "../services/authService.js";

/**
 * Initializes the login page functionality
 * Sets up form submission and navigation to registration
 */
export function initLogin() {
  const form = document.getElementById("login_form");

  // Form event
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent page reload

    // Get form input values
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Attempt to log in
    const user = await login(email, password);

    if (!user) {
      // alert("Incorrect credentials"); // Error validation
      const errorMsg = document.getElementById("login-error");
      errorMsg.textContent = "Credenciales incorrectas";
      errorMsg.style.display = "block";
      return;
    }

    // If successful, redirect according to role
    loadView(user.role === "admin" ? "admin" : "tareas");
  });

  // Link to go to registration
  const linkRegistro = document.getElementById("linkRegistro");
  linkRegistro.addEventListener("click", (e) => {
    e.preventDefault();
    loadView("registro");
  });
}