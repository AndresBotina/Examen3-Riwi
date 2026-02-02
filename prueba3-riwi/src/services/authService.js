/**
 * Auth Service - Handles user authentication and profile management
 * Provides functions for login, logout, registration, and user data access
 */

// Get user from localStorage
export function getUser() {
  const data = localStorage.getItem("user");
  return data ? JSON.parse(data) : null;
}

// Check if user is admin
export function isAdmin() {
  const user = getUser();
  return user && user.role === "admin";
}

// Function to log in
export async function login(email, password) {
  try {
    const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
    if (!res.ok) throw new Error("Error en login");

    const users = await res.json();

    if (users.length === 0) return null;

    const user = users[0];

    localStorage.setItem("user", JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }));

    return user;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// Function to register a new user
export async function registrarUsuario(name, email, password) {
  try {
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role: "user" })
    });
    return await res.json();
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// Update user profile
export async function updateUser(id, userData) {
  try {
    const res = await fetch(`http://localhost:3000/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });
    const updatedUser = await res.json();

    // Also update localStorage
    localStorage.setItem("user", JSON.stringify({
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role
    }));

    return updatedUser;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// Get full user data from API
export async function getUserById(id) {
  try {
    // Use query parameter instead of path to avoid ID type mismatch (string vs number)
    const res = await fetch(`http://localhost:3000/users?id=${id}`);
    const users = await res.json();
    return users.length > 0 ? users[0] : null;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

// Log out
export function logout() {
  localStorage.removeItem("user");
}