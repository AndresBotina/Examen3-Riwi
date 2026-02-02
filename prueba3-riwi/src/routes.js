/**
 * Routes configuration - Maps view names to their initialization functions
 * Each route corresponds to an HTML template in /src/views/
 */
import { initLogin } from "./pages/login.js";
import { initRegistro } from "./pages/registro.js";
import { initTareas } from "./pages/tareas.js";
import { initMisTareas } from "./pages/misTareas.js";
import { initAdmin } from "./pages/admin.js";
import { initPerfil } from "./pages/perfil.js";

/**
 * Route definitions object
 * Keys: route names matching HTML file names in views/
 * Values: initialization functions for each page
 */
export const routes = {
  login: initLogin,           // User login page
  registro: initRegistro,     // New user registration
  tareas: initTareas,         // Task listing (for regular users)
  misTareas: initMisTareas,   // User's assigned tasks
  admin: initAdmin,           // Admin dashboard
  perfil: initPerfil          // User profile page
};