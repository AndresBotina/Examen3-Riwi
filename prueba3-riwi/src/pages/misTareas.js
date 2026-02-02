/**
 * My Tasks Page - Shows tasks assigned to the current user
 * Allows marking tasks as completed
 */
import { loadView } from "../router.js";
import { getUser } from "../services/authService.js";
import { getMisAsignaciones, cambiarEstadoTarea, getTaskById } from "../services/taskService.js";

/**
 * Initializes the user's assigned tasks page
 * Loads and displays all tasks assigned to the current user
 */
export async function initMisTareas() {
    // Verify user authentication
    const user = getUser();
    if (!user) {
        loadView("login");
        return;
    }

    const container = document.getElementById("mis-tareas-lista");
    container.innerHTML = "<p>Cargando...</p>";

    const asignaciones = await getMisAsignaciones(user.id);

    if (asignaciones.length === 0) {
        container.innerHTML = "<p>No tienes tareas asignadas. <a href='#' id='ir-tareas' style='color: #000000;'>Ver tareas disponibles</a></p>";
        document.getElementById("ir-tareas")?.addEventListener("click", (e) => {
            e.preventDefault();
            loadView("tareas");
        });
        return;
    }

    container.innerHTML = "";

    let tasksShown = 0;

    for (const asignacion of asignaciones) {
        try {
            // With _expand=task, the task is inside assignment.task
            // If _expand fails (json-server bug or id mismatch), try manual fetch.
            let task = asignacion.task;

            if (!task && asignacion.taskId) {
                console.warn(`_expand failed for assignment ${asignacion.id}, trying manual fetch.`);
                task = await getTaskById(asignacion.taskId);
            }

            if (!task) {
                console.warn(`Assignment ${asignacion.id} has an invalid taskId (${asignacion.taskId}).`);
                continue;
            }

            tasksShown++;
            const card = document.createElement("div");
            card.className = "task-card";

            // Color according to status
            const estadoBg = {
                pendiente: "#fff3cd",
                "en-progreso": "#cce5ff",
                completada: "#d4edda"
            };

            card.style.background = estadoBg[task.estado] || "#f8f9fa";

            card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h3>${task.titulo}</h3>
            <p style="color: #666; margin: 10px 0;">${task.descripcion || "Sin descripción"}</p>
            <p><strong>Fecha límite:</strong> ${task.fechaLimite}</p>
            <p><strong>Asignada el:</strong> ${new Date(asignacion.fechaAsignacion).toLocaleDateString()}</p>
            <p>
              <span style="background: ${task.estado === "completada" ? "#356b52" : "#817142"}; color: ${task.estado === "completada" ? "white" : "black"}; padding: 3px 8px; border-radius: 4px; font-size: 12px;">
                ${task.estado === "completada" ? "Completada" : "Pendiente"}
              </span>
            </p>
          </div>
          <div style="display: flex; align-items: center;">
            ${task.estado !== "completada" ?
                    `<button class="btn-completar" data-task-id="${task.id}" style="background: #5578ac; color: white; padding: 5px 10px; border-radius: 4px; border: none; cursor: pointer;">Completar Tarea</button>`
                    :
                    `<span style="color: #0a301e; font-weight: bold;">Completada</span>`
                }
          </div>
        </div>
      `;

            container.appendChild(card);
        } catch (error) {
            console.error("Error al renderizar tarea:", error);
        }
    }

    if (tasksShown === 0) {
        container.innerHTML = "<p>Tienes asignaciones, pero las tareas no se pudieron cargar. Posiblemente IDs inválidos.</p>";
    }

    // Event Delegation for complete buttons
    container.addEventListener("click", async (e) => {
        if (e.target.classList.contains("btn-completar")) {
            const taskId = e.target.dataset.taskId;
            // Direct completion
            const result = await cambiarEstadoTarea(taskId, "completada");
            if (result) {
                showMisTareasFeedback("Tarea completada", "success");
                initMisTareas();
            } else {
                showMisTareasFeedback("Error al completar", "error");
            }
        }
    });
}

/**
 * Displays feedback message on the My Tasks page
 * @param {string} message - Message to show
 * @param {string} type - "success" or "error"
 */
function showMisTareasFeedback(message, type = "success") {
    const feedback = document.getElementById("mis-tareas-feedback");
    if (!feedback) return;

    feedback.textContent = message;
    feedback.style.display = "block";

    if (type === "success") {
        feedback.style.background = "#d4edda";
        feedback.style.color = "#5f926a9a";
        feedback.style.border = "1px solid #c3e6cb";
    } else {
        feedback.style.background = "#f8d7da";
        feedback.style.color = "#721c2598";
        feedback.style.border = "1px solid #f5c6cb";
    }

    // Hide after 3 seconds
    setTimeout(() => {
        feedback.style.display = "none";
    }, 3000);
}
