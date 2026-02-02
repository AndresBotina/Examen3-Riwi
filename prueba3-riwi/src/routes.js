import { initLogin } from "./pages/login.js";
import { initRegistro } from "./pages/registro.js";
import { initTareas } from "./pages/tareas.js";
import { initMisTareas } from "./pages/misTareas.js";
import { initAdmin } from "./pages/admin.js";
import { initPerfil } from "./pages/perfil.js";

export const routes = {
  login: initLogin,
  registro: initRegistro,
  tareas: initTareas, // Previously "eventos"
  misTareas: initMisTareas, // Previously "misEventos"
  admin: initAdmin,
  perfil: initPerfil // New route
};