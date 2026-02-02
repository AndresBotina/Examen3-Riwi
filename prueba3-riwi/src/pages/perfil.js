/**
 * Profile Page - Displays and allows editing of user profile information
 */
import { loadView } from "../router.js";
import { getUser, getUserById, updateUser } from "../services/authService.js";

/**
 * Initializes the profile page
 * Loads user data and sets up the profile update form
 */
export async function initPerfil() {
    const user = getUser();
    if (!user) {
        loadView("login");
        return;
    }

    // Get full user data from API
    const fullUser = await getUserById(user.id);
    if (!fullUser) {
        showPerfilFeedback("Error al cargar la información del perfil", "error");
        return;
    }

    // 1. Fill STATIC column (Left)
    document.getElementById("static_name").textContent = fullUser.name;
    document.getElementById("static_email").textContent = fullUser.email;
    document.getElementById("static_role").textContent = fullUser.role;
    document.getElementById("static_id").textContent = fullUser.id;
    document.getElementById("avatar-initial").textContent = fullUser.name.charAt(0).toUpperCase();

    // 2. Fill FORM (Right)
    document.getElementById("perfil_name").value = fullUser.name;
    document.getElementById("perfil_email").value = fullUser.email;
    document.getElementById("perfil_password").value = ""; // Clear password

    const form = document.getElementById("perfil_form");

    // Clone to clear previous listeners
    const newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);

    const finalForm = document.getElementById("perfil_form"); // Re-capture DOM element

    finalForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("perfil_name").value;
        const email = document.getElementById("perfil_email").value;
        const password = document.getElementById("perfil_password").value;

        // Prepare data to update
        const userData = {
            id: fullUser.id,
            name,
            email,
            password: password || fullUser.password, // If unchanged, keep previous
            role: fullUser.role
        };

        const result = await updateUser(user.id, userData);

        if (result) {
            showPerfilFeedback("Perfil actualizado correctamente", "success");
            // Wait a moment and reload to refresh static data too
            setTimeout(() => {
                initPerfil();
            }, 1000);
        } else {
            showPerfilFeedback("Error al actualizar perfil", "error");
        }
    });
}

/**
 * Displays feedback message on the profile page
 * @param {string} message - Message to display
 * @param {string} type - "success" or "error"
 */
function showPerfilFeedback(message, type = "success") {
    const feedback = document.getElementById("perfil-feedback");
    if (!feedback) return;

    feedback.textContent = message;
    feedback.style.display = "block";

    if (type === "success") {
        feedback.style.background = "#d4edda";
        feedback.style.color = "#456e4f";
        feedback.style.border = "1px solid #c3e6cb";
    } else {
        feedback.style.background = "#f8d7da";
        feedback.style.color = "#7c2a32cb";
        feedback.style.border = "1px solid #f5c6cb";
    }

    // Hide after 3 seconds
    setTimeout(() => {
        feedback.style.display = "none";
    }, 3000);
}
