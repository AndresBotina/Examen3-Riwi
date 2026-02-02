/**
 * Navbar Component - Dynamic navigation bar based on user role and current view
 */
import { loadView } from "../router.js";
import { isAdmin, logout } from "../services/authService.js";

/**
 * Renders the navigation bar dynamically
 * Shows different options based on user role (admin/user) and current view
 * @param {string} view - Current active view name
 */
export function renderNavbar(view) {
  const navbarContainer = document.getElementById("navbar");
  const user = JSON.parse(localStorage.getItem("user"));

  // If no user or we are in login/register, do not show navbar
  if (!user || view === "login" || view === "registro") {
    navbarContainer.innerHTML = "";
    return;
  }

  const admin = isAdmin();

  // Admin does NOT see normal user tasks
  const showTareas = !admin && view !== "tareas";
  const showMisTareas = !admin && view !== "misTareas";
  // Everyone sees profile unless they are already there
  const showPerfil = view !== "perfil";

  navbarContainer.innerHTML = `
    <nav style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      background: #e0e0e0;
      color: black;
      padding: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 1000;
      border-bottom: 1px solid black;
    ">
      <div style="font-size: 1.2em;">
        <strong>CRUDZASO</strong> 
        <span style="font-size: 0.8em; color: #333; margin-left: 10px;">
          ${user.name} ${admin ? "(Admin)" : ""}
        </span>
      </div>
      <div>
        ${admin && view !== "admin" ? `<a href="#" id="btnDashboard" style="color: blue; margin: 0 10px;">Panel Admin</a>` : ""}
        ${showTareas ? `<a href="#" id="btnTareas" style="color: blue; margin: 0 10px;">Tareas</a>` : ""}
        ${showMisTareas ? `<a href="#" id="btnMisTareas" style="color: black; margin: 0 10px;">Mis Tareas</a>` : ""}
        ${showPerfil ? `<a href="#" id="btnPerfil" style="color: black; margin: 0 10px;">Perfil</a>` : ""}
        <button id="btnLogout" style="margin-left: 10px; color:red" >Salir</button>
      </div>
    </nav>
  `;

  // Logout button event
  document.getElementById("btnLogout").addEventListener("click", () => {
    logout();
    loadView("login");
  });

  // Navigation events
  if (showTareas) {
    document.getElementById("btnTareas").addEventListener("click", (e) => {
      e.preventDefault();
      loadView("tareas");
    });
  }

  if (showMisTareas) {
    document.getElementById("btnMisTareas").addEventListener("click", (e) => {
      e.preventDefault();
      loadView("misTareas");
    });
  }

  if (admin && view !== "admin") {
    document.getElementById("btnDashboard").addEventListener("click", (e) => {
      e.preventDefault();
      loadView("admin");
    });
  }

  if (showPerfil) {
    document.getElementById("btnPerfil").addEventListener("click", (e) => {
      e.preventDefault();
      loadView("perfil");
    });
  }
}