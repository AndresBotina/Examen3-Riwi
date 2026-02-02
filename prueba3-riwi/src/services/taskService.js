/**
 * Task Service - Handles all task-related API operations
 * Provides CRUD operations for tasks and assignment management
 */

// Get all tasks
export async function getTasks() {
    try {
        const res = await fetch("http://localhost:3000/tasks");
        if (!res.ok) throw new Error("Error al traer tareas");
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}

// Get a task by ID
export async function getTaskById(id) {
    try {
        const res = await fetch(`http://localhost:3000/tasks/${id}`);
        if (!res.ok) throw new Error("Error al traer tarea");
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

// Create new task (admin)
export async function createTask(task) {
    try {
        const res = await fetch("http://localhost:3000/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task)
        });
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

// Update task (admin)
export async function updateTask(id, task) {
    try {
        const res = await fetch(`http://localhost:3000/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task)
        });
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

// Delete task (admin) and its assignments via cascade
export async function deleteTask(id) {
    try {
        // 1. Find assignments for this task to delete them first
        const resAsign = await fetch(`http://localhost:3000/asignaciones?taskId=${id}`);
        const asignaciones = await resAsign.json();

        // 2. Delete each found assignment
        await Promise.all(asignaciones.map(a =>
            fetch(`http://localhost:3000/asignaciones/${a.id}`, { method: "DELETE" })
        ));

        // 3. Delete the task
        await fetch(`http://localhost:3000/tasks/${id}`, {
            method: "DELETE"
        });
        return true;
    } catch (error) {
        console.error("Error:", error);
        return false;
    }
}

// Assign task to user
export async function asignarTarea(taskId, userId) {
    try {
        // Check if already assigned
        const resAsignaciones = await fetch(`http://localhost:3000/asignaciones?userId=${userId}&taskId=${taskId}`);
        const yaAsignada = await resAsignaciones.json();

        if (yaAsignada.length > 0) {
            // alert("Ya tienes esta tarea asignada"); // REMOVED
            return { success: false, message: "Ya tienes esta tarea asignada" };
        }

        // Create assignment
        await fetch("http://localhost:3000/asignaciones", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                taskId,
                userId,
                fechaAsignacion: new Date().toISOString()
            })
        });

        return { success: true, message: "¡Tarea asignada exitosamente!" };
    } catch (error) {
        console.error("Error:", error);
        // alert("Error al asignar tarea"); // REMOVED
        return { success: false, message: "Error al asignar tarea" };
    }
}

// Get user assignments
export async function getMisAsignaciones(userId) {
    try {
        // _expand=task caused issues with json-server (returned empty), so we removed it
        // and let misTareas.js handle the manual task fetch.
        const res = await fetch(`http://localhost:3000/asignaciones?userId=${userId}`);
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}

// Change task status
export async function cambiarEstadoTarea(taskId, nuevoEstado) {
    try {
        // First get the current task
        const task = await getTaskById(taskId);
        if (!task) return false;

        // Update only the status
        const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...task, estado: nuevoEstado })
        });
        return await res.json();
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}
