# 🛒 Product Management System

A full-stack Product Management application built with **React**, **Node.js**, **Express**, **MongoDB**, and **Zustand**.
It allows users to **add, edit, delete, and search products** with category-based filtering.

---

## 🚀 Features

- ✅ Add new products
- ✏️ Edit existing products
- ❌ Delete products
- 🔍 Search products (case-insensitive & partial match)
- 🏷️ Filter by category
- ⚡ Debounced search (optimized API calls)
- 🧠 Global state management using Zustand
- 💾 Persistent storage using Zustand middleware

---

## 🏗️ Tech Stack

### Frontend

- React.js
- Tailwind CSS
- Zustand (State Management)
- Axios

### Backend

- Node.js
- Express.js
- MongoDB (Mongoose)

---

---

## ⚙️ Environment Variables

Create a `.env` file in the root (or server folder):

```
PORT=8000
DB_URL=your_mongodb_connection_string
```

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone git remote add origin https://github.com/Rajlakhera321/Fullstack_assess.git
cd your-repo-name
```

---

### 2️⃣ Install dependencies

#### Backend

```
cd server
npm install
```

#### Frontend

```
cd client
npm install
```

---

### 3️⃣ Run the application

#### Start Backend

```
cd server
npm run dev
```

#### Start Frontend

```
cd client
npm start
```

---

## 🌐 API Endpoints

### 📌 Get Products (with search & filter)

```
GET /api/products?name=shirt&category=pant
```

---

### ➕ Add Product

```
POST /api/products
```

Body:

```json
{
  "name": "Shirt",
  "category": "Clothing",
  "price": 1000,
  "quantity": 10
}
```

---

### ✏️ Update Product

```
PUT /api/products/:id
```

---

### ❌ Delete Product

```
DELETE /api/products/:id
```

---

## 🔍 Search Behavior

- Case-insensitive search
- Partial matching using MongoDB regex
- Supports combined filters:
  - Name
  - Category

---

## 🧠 State Management (Zustand)

- Global store for product list
- Automatically updates UI on add/edit/delete
- Persistent storage using localStorage

---

## ⚠️ Common Issues

### CORS Error

Make sure backend has CORS enabled:

```js
const cors = require("cors");
app.use(cors());
```

---

### Tailwind not working

- Ensure `index.css` includes:

```
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

---

## 🚀 Future Improvements

- Pagination
- Sorting (price, name)
- Authentication (JWT)
- Role-based access
- Image upload for products

---

## 🤝 Contributing

Pull requests are welcome!
For major changes, please open an issue first.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Raj Lakhera**

---
