# Project Name

A full-stack web application built with **React** on client-side frontend and **Django** on for a server-side api.

---

## 🚀 Tech Stack

### Frontend
- React
- JavaScript (ES6+)
- HTML5 / CSS3
- Axios / Fetch API
- React Router (if applicable)

### Backend
- Django
- Python 3
- SQLite3, what django uses

### Terminal
I use bash for the entirety of the project.
---

## 📁 Project Structure

```text
your-folders-root-name/
│
├── backend/
|   ├── backend/
│   ├── manage.py
│   ├── backendApp/
│   └── app/
│
├── frontend/
│   ├── package.json
│   ├── src/
│   └── public/
└── README.md
```

## ⚙️ Installation & Setup
### Prerequisites

- Node.js & npm
- Python
- pip

### React
```bash
cd frontend
npm install
```

### Django
```bash
python -m venv vango
source vango/Scripts/activate
pip install -r requirements.txt
```

## Running
React is dependent on Django to run. Make sure Django "runserver" command is used first. In "your-folders-root-name" directory: 
```bash
source vango/Scripts/activate
python backend/manage.py runserver & npm run dev --prefix frontend
```
- Django server is running on http://localhost:8000
- React server is running of http://localhost:5173
- React is the better one to use, but another way to use django rest framework is going straight to http://localhost:8000/users/
