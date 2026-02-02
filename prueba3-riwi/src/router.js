/**
 * Router module - Handles SPA view navigation
 */
import { renderNavbar } from "./components/navbar.js";
import { routes } from "./routes.js";

/**
 * Loads and renders a view dynamically
 * @param {string} view - The name of the view to load (e.g., "login", "tareas")
 */
export async function loadView(view) {
  console.log("Cargando vista:", view);
  
  // Update navbar based on current view
  renderNavbar(view);
  
  // Fetch HTML template for the requested view
  const res = await fetch(`/src/views/${view}.html`);
  const html = await res.text();
  
  // Inject HTML into the main app container
  document.getElementById("app").innerHTML = html;

  // Execute the view's initialization function if it exists
  if (routes[view]) routes[view]();
}