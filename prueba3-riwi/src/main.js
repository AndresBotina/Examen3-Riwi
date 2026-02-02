
// Import router to handle view navigation
import { loadView } from "./router.js";
// Import function to get user from localStorage
import { getUser } from "./services/authService.js";
// Import CSS styles
import "./style.css";

// When the page is fully loaded
window.addEventListener("load", () => {
  const user = getUser(); // Get the saved user

  if (user) {
    // If user is logged in, redirect to their corresponding view
    // Admin goes to "admin", user goes to "tareas"
    loadView(user.role === "admin" ? "admin" : "tareas");
  } else {
    // If no user, show login
    loadView("login");
  }
});