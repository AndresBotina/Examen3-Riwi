/**
 * Registration Page - Handles new user account creation
 */
import { loadView } from "../router.js";
import { registrarUsuario } from "../services/authService.js";

/**
 * Initializes the registration page functionality
 * Handles form submission and navigation back to login
 */
export function initRegistro() {
  const form = document.getElementById("registro_form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Simple empty field validation (already handled by "required" in HTML)
    if (!name || !email || !password) {
      alert("Completa todos los campos");
      return;
    }

    // Create the user
    const user = await registrarUsuario(name, email, password);

    if (user) {
      alert("Cuenta creada. Ahora inicia sesión");
      loadView("login"); // Redirect to login
    } else {
      alert("Error al crear la cuenta");
    }
  });

  // Link to return to login
  const linkLogin = document.getElementById("linkLogin");
  linkLogin.addEventListener("click", (e) => {
    e.preventDefault();
    loadView("login");
  });
}