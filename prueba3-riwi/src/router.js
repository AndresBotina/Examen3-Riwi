import { renderNavbar } from "./components/navbar.js";
import { routes } from "./routes.js";

export async function loadView(view) {
  console.log("Cargando vista:", view);
  renderNavbar(view);
  
  const res = await fetch(`/src/views/${view}.html`);
  const html = await res.text();
  document.getElementById("app").innerHTML = html;

  if (routes[view]) routes[view]();
}