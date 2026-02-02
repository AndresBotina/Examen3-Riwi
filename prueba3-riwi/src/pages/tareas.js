/**
 * Tasks Page - Main task listing and management for regular users
 * Allows creating, editing, deleting, and assigning tasks
 */
import { loadView } from "../router.js";
import { getUser } from "../services/authService.js";
import { getTasks, asignarTarea, createTask, updateTask, deleteTask } from "../services/taskService.js";

/**
 * Initializes the tasks page
 * Sets up form listeners and renders the task list
 */
export async function initTareas() {
  // Verify user is logged in
  const user = getUser();
  if (!user) {
    loadView("login");
    return;
  }

  // --- Setup Listeners (Form is now in HTML) ---
  const btnCrear = document.getElementById("btnCrearTarea");
  const btnCancelar = document.getElementById("btnCancelar");
  const formContainer = document.getElementById("form-container");
  const formTitle = document.getElementById("form-title");
  const form = document.getElementById("form-tarea-user");

  // Clear previous listeners by cloning buttons (technique to avoid duplicate listeners)
  const newBtnCrear = btnCrear.cloneNode(true);
  btnCrear.parentNode.replaceChild(newBtnCrear, btnCrear);

  const newBtnCancelar = btnCancelar.cloneNode(true);
  btnCancelar.parentNode.replaceChild(newBtnCancelar, btnCancelar);

  const newForm = form.cloneNode(true);
  form.parentNode.replaceChild(newForm, form);

  // Now add listeners to new elements
  const finalBtnCrear = document.getElementById("btnCrearTarea");
  const finalBtnCancelar = document.getElementById("btnCancelar");
  const finalForm = document.getElementById("form-tarea-user");

  finalBtnCrear.addEventListener("click", () => {
    finalForm.dataset.editingId = "";
    formTitle.textContent = "Crear Tarea";
    finalForm.reset();
    formContainer.style.display = "block";
  });

  finalBtnCancelar.addEventListener("click", () => {
    formContainer.style.display = "none";
  });

  finalForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = finalForm.querySelector("button[type='submit']");
    if (submitBtn) {
      if (submitBtn.disabled) return;
      submitBtn.disabled = true;
      submitBtn.textContent = "Guardando...";
    }

    const titulo = document.getElementById("titulo").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const fechaLimite = document.getElementById("fechaLimite").value;
    const prioridad = document.getElementById("prioridad").value;

    // Validation
    if (!titulo || !fechaLimite || !prioridad) {
      showFeedback("Por favor completa todos los campos obligatorios", "error");
      return;
    }

    const idToEdit = finalForm.dataset.editingId;

    // Helper to get current task (to preserve fields)
    const getCurrentTask = async (id) => {
      const tasks = await getTasks();
      return tasks.find(t => t.id === id);
    };

    try {
      if (idToEdit) {
        // Preserve existing data when editing
        const existingTask = await getCurrentTask(idToEdit);
        if (!existingTask) throw new Error("Tarea no encontrada");

        await updateTask(idToEdit, {
          ...existingTask, // Maintains creatorId, status, etc.
          titulo,
          descripcion,
          fechaLimite,
          prioridad
        });
        showFeedback("Tarea actualizada correctamente", "success");
        finalForm.dataset.editingId = "";
      } else {
        // On create, add creatorId
        await createTask({
          titulo,
          descripcion,
          fechaLimite,
          prioridad,
          estado: "pendiente",
          creatorId: user.id
        });
        showFeedback("Tarea creada correctamente", "success");
      }

      // Hide form and reload list
      formContainer.style.display = "none";
      finalForm.reset();
      await renderTasks(user);
    } catch (error) {
      console.error("Error al guardar tarea:", error);
      showFeedback("Error al guardar la tarea", "error");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = idToEdit ? "Actualizar Tarea" : "Crear Tarea";
      }
    }
  });

  // --- Render Initial List ---
  await renderTasks(user);
}

/**
 * Displays a feedback message to the user (success or error)
 * @param {string} message - Message to display
 * @param {string} type - Type of feedback: "success" or "error"
 */
function showFeedback(message, type = "success") {
  const feedback = document.getElementById("user-feedback");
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

// Separate function to render only the list (avoids duplicating listeners or static UI)
async function renderTasks(user) {
  const container = document.getElementById("tareas-lista");

  // Completely clear container (this removes previous listeners)
  container.innerHTML = "<p>Cargando...</p>";

  try {
    const tasks = await getTasks();

    // Clear again before rendering
    container.innerHTML = "";

    if (tasks.length === 0) {
      container.innerHTML = "<p>No hay tareas disponibles.</p>";
      return;
    }

    // Create a DocumentFragment for better performance
    const fragment = document.createDocumentFragment();

    tasks.forEach((task) => {
      const card = document.createElement("div");
      card.className = "task-card";

      // Color according to priority
      const prioridadColor = {
        alta: "#221514",
        media: "#292216",
        baja: "#1a3023"
      };

      // Color according to status
      const estadoColor = {
        pendiente: "#95a5a6",
        "en-progreso": "#263742",
        completada: "#1b2b21"
      };

      const isCreator = task.creatorId === user.id;

      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <h3>${task.titulo}</h3>
            <p style="color: #666; margin: 10px 0;">${task.descripcion || "Sin descripción"}</p>
            <p><strong>Fecha límite:</strong> ${task.fechaLimite}</p>
            <p>
              <span style="background: ${prioridadColor[task.prioridad] || "#999"}; color: white; padding: 3px 8px; border-radius: 4px; font-size: 12px;">
                ${task.prioridad?.toUpperCase() || "SIN PRIORIDAD"}
              </span>
              <span style="background: ${estadoColor[task.estado] || "#999"}; color: white; padding: 3px 8px; border-radius: 4px; font-size: 12px; margin-left: 5px;">
                ${task.estado || "pendiente"}
              </span>
            </p>
          </div>
          <div>
            ${`<button class="btn-asignar" data-task-id="${task.id}" style="background: #ebe8e8; color: black">Hacer Tarea</button>`}
            ${isCreator ? `
              <button class="btn-editar" data-task-id="${task.id}" style="background: #4d4b49; color: white; margin-right: 5px;">Editar</button>
              <button class="btn-eliminar" data-task-id="${task.id}" style="background: #3b3939; color: white;">Eliminar</button>
            ` : ""}
          </div>
        </div>
      `;

      fragment.appendChild(card);
    });

    // Add everything at once
    container.appendChild(fragment);

    // IMPORTANT: Use event delegation instead of adding individual listeners
    // IMPORTANT: Use event delegation instead of adding individual listeners
    container.addEventListener("click", async (e) => {
      const target = e.target;

      // Assign Button
      if (target.classList.contains("btn-asignar")) {
        const btn = target;
        if (btn.disabled) return; // Double check
        btn.disabled = true; // Disable immediately
        btn.textContent = "Asignando...";

        const taskId = btn.dataset.taskId;
        console.log("Intentando asignar tarea, ID:", taskId);

        if (!taskId) {
          showFeedback("Error: ID de tarea no válido", "error");
          btn.disabled = false;
          btn.textContent = "Hacer Tarea";
          return;
        }

        try {
          const result = await asignarTarea(taskId, user.id);

          if (result.success) {
            showFeedback(result.message, "success");
            await renderTasks(user);
          } else {
            showFeedback(result.message, "error");
            btn.disabled = false;
            btn.textContent = "Hacer Tarea";
          }
        } catch (err) {
          console.error(err);
          btn.disabled = false;
          btn.textContent = "Hacer Tarea";
        }
      }

      // Delete Button
      if (target.classList.contains("btn-eliminar")) {
        const taskId = target.dataset.taskId;
        // Removed confirm() for smoother UX
        await deleteTask(taskId);
        showFeedback("Tarea eliminada", "success");
        await renderTasks(user);
      }

      // Edit Button
      if (target.classList.contains("btn-editar")) {
        const taskId = target.dataset.taskId;
        const tasks = await getTasks();
        const task = tasks.find(t => t.id === taskId);

        if (task) {
          const form = document.getElementById("form-tarea-user");
          form.dataset.editingId = task.id;

          document.getElementById("form-title").textContent = "Editar Tarea";
          document.getElementById("titulo").value = task.titulo;
          document.getElementById("descripcion").value = task.descripcion;
          document.getElementById("fechaLimite").value = task.fechaLimite;
          document.getElementById("prioridad").value = task.prioridad;
          document.getElementById("form-container").style.display = "block";

          // Scroll to form
          document.getElementById("form-container").scrollIntoView({ behavior: "smooth" });
        }
      }
    });

  } catch (error) {
    console.error("Error al cargar tareas:", error);
    container.innerHTML = "<p>Error al cargar las tareas.</p>";
  }
}