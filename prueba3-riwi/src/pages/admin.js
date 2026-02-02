/**
 * Admin Page - Dashboard for task management (admin only)
 * Provides full CRUD operations on tasks and displays metrics
 */
import { loadView } from "../router.js";
import { isAdmin } from "../services/authService.js";
import { getTasks, createTask, updateTask, deleteTask } from "../services/taskService.js";

/**
 * Initializes the admin dashboard
 * Restricted to admin users only
 */
export async function initAdmin() {
  // Protection: admin only
  if (!isAdmin()) {
    loadView("login");
    return;
  }

  // Clone form to avoid duplicate listeners
  const oldForm = document.getElementById("form-crear-tarea");
  const newForm = oldForm.cloneNode(true);
  oldForm.parentNode.replaceChild(newForm, oldForm);

  const form = newForm;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;
    const fechaLimite = document.getElementById("fechaLimite").value;
    const prioridad = document.getElementById("prioridad").value;
    const estado = document.getElementById("estado").value;

    const editingId = form.dataset.editingId;

    try {
      if (editingId) {
        // UPDATE
        await updateTask(editingId, { titulo, descripcion, fechaLimite, prioridad, estado });
        showAdminFeedback("Tarea actualizada correctamente", "success");
        form.dataset.editingId = "";
        form.querySelector("button[type='submit']").textContent = "Crear Tarea";
      } else {
        // CREATE
        await createTask({ titulo, descripcion, fechaLimite, prioridad, estado });
        showAdminFeedback("Tarea creada correctamente", "success");
      }

      form.reset();
      initAdmin();
    } catch (error) {
      console.error("Error:", error);
      showAdminFeedback("Error al guardar tarea", "error");
    }
  });

  /**
   * Displays admin feedback message
   * @param {string} message - Message to display
   * @param {string} type - "success" or "error"
   */
  function showAdminFeedback(message, type = "success") {
    const feedback = document.getElementById("admin-feedback");
    if (!feedback) return;

    feedback.textContent = message;
    feedback.style.display = "block";

    if (type === "success") {
      feedback.style.background = "#d4edda";
      feedback.style.color = "#155724";
      feedback.style.border = "1px solid #c3e6cb";
    } else {
      feedback.style.background = "#f8d7da";
      feedback.style.color = "#721c24";
      feedback.style.border = "1px solid #f5c6cb";
    }

    // Hide after 3 seconds
    setTimeout(() => {
      feedback.style.display = "none";
    }, 3000);
  }


  // List tasks
  const container = document.getElementById("admin-tareas-lista");
  container.innerHTML = "<p>Cargando...</p>";

  const tasks = await getTasks();
  container.innerHTML = "";

  // --- DASHBOARD METRICS ---
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.estado === "pendiente").length;
  const completedTasks = tasks.filter(t => t.estado === "completada").length;

  const dashboardDiv = document.createElement("div");
  dashboardDiv.style.display = "flex";
  dashboardDiv.style.gap = "20px";
  dashboardDiv.style.marginBottom = "30px";
  dashboardDiv.style.padding = "20px";
  dashboardDiv.style.background = "#fff";
  dashboardDiv.style.border = "1px solid #ddd";

  dashboardDiv.innerHTML = `
    <div style="flex: 1; text-align: center;">
        <h3>${totalTasks}</h3>
        <p>Total Tareas</p>
    </div>
    <div style="flex: 1; text-align: center; color: #646464;">
        <h3>${pendingTasks}</h3>
        <p>Pendientes</p>
    </div>
    <div style="flex: 1; text-align: center; color: #000000;">
        <h3>${completedTasks}</h3>
        <p>Completadas</p>
    </div>
  `;
  // Insert dashboard before the list
  const title = document.querySelector("h3"); // "Crear Nueva Tarea"
  title.parentNode.parentNode.insertBefore(dashboardDiv, title.parentNode);
  // -------------------------

  if (tasks.length === 0) {
    container.innerHTML = "<p>No hay tareas creadas.</p>";
    return;
  }

  tasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card";

    // Color according to priority
    const prioridadColor = {
      alta: "#997874",
      media: "#5f5545",
      baja: "#38493f"
    };

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
          <h3>${task.titulo}</h3>
          <p style="color: #666;">${task.descripcion || "Sin descripción"}</p>
          <p><strong>Fecha límite:</strong> ${task.fechaLimite}</p>
          <p>
            <span style="background: ${prioridadColor[task.prioridad] || "#999"}; color: white; padding: 3px 8px; border-radius: 4px; font-size: 12px;">
              ${task.prioridad?.toUpperCase() || "N/A"}
            </span>
            <span style="background: #95a5a6; color: white; padding: 3px 8px; border-radius: 4px; font-size: 12px; margin-left: 5px;">
              ${task.estado || "pendiente"}
            </span>
          </p>
        </div>
        <div>
          <button id="edit-${task.id}" style="background: #1f2020; color: white; margin-right: 5px;">Editar</button>
          <button id="delete-${task.id}" style="background: #0f0e0e; color: white;">Eliminar</button>
        </div>
      </div>
    `;

    container.appendChild(card);

    // Delete Button
    document.getElementById(`delete-${task.id}`).addEventListener("click", async () => {
      // No intrusive confirmation, just feedback
      const success = await deleteTask(task.id);
      if (success) {
        showAdminFeedback("Tarea eliminada", "success");
        initAdmin();
      } else {
        showAdminFeedback("Error al eliminar", "error");
      }
    });

    // Edit Button
    document.getElementById(`edit-${task.id}`).addEventListener("click", () => {
      document.getElementById("titulo").value = task.titulo;
      document.getElementById("descripcion").value = task.descripcion || "";
      document.getElementById("fechaLimite").value = task.fechaLimite;
      document.getElementById("prioridad").value = task.prioridad || "";
      document.getElementById("estado").value = task.estado || "pendiente";

      form.dataset.editingId = task.id;
      form.querySelector("button[type='submit']").textContent = "Actualizar Tarea";
    });
  });
}
