# Smart To-Do Manager 

📌 **Objective**  
Build a Full Stack Smart To-Do Manager to manage tasks efficiently, using HTML, Tailwind CSS, Vanilla JavaScript, Node.js, and a JSON file as the database.

---

## 🛠️ Tech Stack

- **Frontend:** HTML, Tailwind CSS, Vanilla JavaScript  
- **Backend:** Node.js + Express  
- **Database:** `db.json` (JSON file using Node.js `fs` module)  

---

## 📂 Project Structure

smart-todo-manager/
├── index.html
├── README.md
└── backend/
├── server.js
├── db.json
└── package.json


> ⚠️ Strict structure required. Incorrect structure may result in marks deduction.

---

## ✨ Features

### Frontend (UI + Logic)  
- Add task  
- Delete task  
- Toggle task status (Pending ↔ Completed)  
- Search tasks  
- Filter tasks by Status or Category  
- Due date support  
- Mobile responsive design  
- Modern, clean UI  

### Backend (Express API)

| Method | Endpoint       | Function            |
|--------|----------------|------------------|
| GET    | /tasks         | Fetch all tasks     |
| POST   | /tasks         | Add new task        |
| PUT    | /tasks/:id     | Update task status  |
| DELETE | /tasks/:id     | Delete task         |

- All data is persisted in `db.json` using Node.js `fs` module.

---

## 🚀 How to Run

1. Clone the repository:

```bash
git clone https://github.com/supraja-shetty/smart-todo-manager.git
cd smart-todo-manager
Navigate to the backend folder:

cd backend

Install dependencies:

npm install

Start the server:

node server.js

Open index.html in your browser to use the app.
Testing Criteria

We will test the following:

Add 5 tasks and refresh → data should persist

Toggle task status

Delete task

Filter by category (e.g., Work)

Search tasks by keyword

Open in mobile view
