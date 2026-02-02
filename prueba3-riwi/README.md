#Task Management System

## Project Description

Web system developed as a Single Page Application (SPA) for task management and assignment. It allows administrators to create and assign tasks, while users can view and manage the status of their responsibilities. The project implements role-based access control.

### Main Features:

**For Users:**
- Registration and login
- Viewing assigned tasks (My Tasks)
- Managing task status (e.g., In Progress, Completed)
- Filtering tasks by priority

**For Administrators:**
- Control panel
- Creating new tasks
- Assigning tasks to specific users
- Deleting and managing tasks overall

---

## Technologies Used

- **Vanilla JavaScript** - Client-side logic
- **HTML5 and CSS3** - Structure and styles
- **Vite** - Development environment
- **json-server** - Mocked backend (REST API)
- **LocalStorage** - Session management

---

## Prerequisites

- [Node.js](https://nodejs.org/) (version 14+)
- mpn

---

## Execution Instructions

### 1. Clone the repository

```Tap: `git clone https://github.com/AndresBotina/Examen3-Riwi.git`
# or download the ZIP file
```

### 2. Install dependencies

```Tap: `npm install`
```

### 3. Initialize the database (Terminal 1)

```tap
npx server-json --watch db.json --port 3000
```
*Leave this terminal open.*

### 4. Start application (Terminal 2)

```tap
npm run developer
```

Go to: **http://localhost:5173/**

---

## Test Users (db.json)

| role | Email | Password |

|-----|-------|----------|

**Administrator** | admin@email.com | 1234 |

**User** | user@email.com | 1234 |

---

## Project Structure

```
task-management/
├── src/
│ ├── components/ # Reusable UI components
│ ├── pages/
│ │ ├── login.js # Authentication
│ │ ├── registration.js # New users
│ │ ├── tasks.js # Task overview
│ │ ├── myTasks.js # Tasks of the logged-in user
│ │ ├── admin.js # Admin panel
│ │ └── profile.js # User profile
│ ├── services/ #API Communication
│ ├── router.js#SPA Router
│ └── main.js # Entry Point
├── db.json # Database (users, tasks, assignments)
└── index.html
```

---

## Technical Features

- **Task Management**: Data model with title, description, due date, priority, and status.

- **Assignments**: Relationship between users and tasks.

- **SPA**: Smooth navigation without page reloads.

- **Authentication**: Route protection for admin/user.

---

## Workflow

1. **Admin** creates tasks by defining priority and due date.

2. **Admin** assigns tasks to registered users.
3. **User** logs in and views their tasks in "My Tasks".

4. **User** updates the task status as they progress.

---

## Troubleshooting

- **Connection Error**: Verify that `json-server` is running on port 3000.
- **Tasks Not Loading**: Check the browser console for network errors.

---

## Coder Information

**Name:** Carlos Andrés Colimba Botina
**Email:** cacbotina@gmail.com
**Date:** 02/02/2026
**Department:** Riwi

---

## License

Educational project for competency assessment.