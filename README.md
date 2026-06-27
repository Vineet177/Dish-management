# 🍽️ Dish Management Dashboard

A full-stack web app to manage and display dish information with real-time publish/unpublish toggling.

---

## 🔗 Live Demo

- **link:** [dish-management live link](https://dish-management-0qg0.onrender.com)

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Axios, Socket.io-client |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Real-time | Socket.io |
| Deployment | Render (backend) |

---

## ✨ Features

- View all 21 dishes with cuisine, flavor, prep time, and description
- Toggle publish/unpublish status with a single click
- Real-time UI updates across all connected clients via Socket.io
- Veg / Non-Veg indicator on each dish card

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dishes` | Fetch all dishes |
| PATCH | `/api/dishes/:dishId/toggle` | Toggle isPublished status |

---

## 📁 Project Structure

```
dish-management/
├── backend/
│   ├── models/Dish.js
│   ├── routes/dishes.js
│   ├── seed.js
│   └── server.js
└── client/
    └── src/
        ├── components/DishCard.jsx
        └── App.jsx
```

---

## 👤 Author

**Vikas Toravi**
- GitHub: [@vikastoravi](https://github.com/vikastoravi)
- LinkedIn: [@vikastoravi18](https://linkedin.com/in/vikastoravi18)