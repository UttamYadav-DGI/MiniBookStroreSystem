# 📚 Mini Bookstore System

## 🚀 Overview

The Mini Bookstore System is a backend application built using **Node.js, Express.js, and MongoDB**.
It manages relationships between **Books, Authors, and Categories** and supports full CRUD operations.

---

## 🧠 Key Features

* 📘 Create, Read, Update, Delete (CRUD) for:

  * Authors
  * Categories
  * Books
* 🔗 Relationship handling between:

  * Book → Author (One-to-Many)
  * Book → Category (One-to-Many)
* 🔄 Populate related data (Author & Category in Books)
* 🧩 Virtual populate to fetch books from Author side
* ❌ Restrict deletion if linked data exists

---

## 🏗️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Tools:** Postman, MongoDB Atlas

---

## 📁 Project Structure

```
project/
│
├── models/
│   ├── Author.js
│   ├── Category.js
│   └── Book.js
│
├── controllers/
│   ├── author.controller.js
│   ├── category.controller.js
│   └── book.controller.js
│
├── routes/
│   ├── author.routes.js
│   ├── category.routes.js
│   └── book.routes.js
│
├── utils/
│   └── AsyncHandler.js
│
├── db/
│   └── db.js
│
└── app.js
```

---

## 🔗 Data Relationships

* A **Book** belongs to:

  * One Author
  * One Category

* An **Author**:

  * Can have multiple Books

* A **Category**:

  * Can have multiple Books

👉 Relationships are implemented using **ObjectId references** in the Book schema.

---

## 📌 API Endpoints

### 📘 Books

* `POST /api/v1/books` → Create book
* `GET /api/v1/books` → Get all books
* `GET /api/v1/books/:id` → Get single book
* `PUT /api/v1/books/:id` → Update book
* `DELETE /api/v1/books/:id` → Delete book

---

### ✍️ Authors

* `POST /api/v1/authors` → Create author
* `GET /api/v1/authors` → Get all authors
* `GET /api/v1/authors/:id` → Get single author (with books)
* `PUT /api/v1/authors/:id` → Update author
* `DELETE /api/v1/authors/:id` → Delete author

---

### 🏷️ Categories

* `POST /api/v1/categories` → Create category
* `GET /api/v1/categories` → Get all categories
* `GET /api/v1/categories/:id` → Get single category (with books)
* `PUT /api/v1/categories/:id` → Update category
* `DELETE /api/v1/categories/:id` → Delete category

---

## 🧪 How It Works

1. Create Authors and Categories
2. Use their `_id` to create Books
3. Relationships are maintained via ObjectId references
4. Use `.populate()` to fetch related data

---

## 📥 Example Request (Create Book)

```json
{
  "title": "Node.js Guide",
  "author": "authorId_here",
  "category": "categoryId_here"
}
```

---

## 🔥 Important Concepts

* **ObjectId Reference:** Used to link collections
* **Populate:** Fetch related data
* **Virtual Populate:** Fetch books inside author dynamically
* **Data Integrity:** Prevent deletion if related data exists

---

## 🎯 Interview Explanation

> This project demonstrates how to design a relational system in MongoDB using Mongoose.
> I used ObjectId references to model relationships and populate to retrieve linked data efficiently.
> I also handled edge cases like preventing deletion of authors/categories with existing books.

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone <your-repo-link>
cd project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Run Server

```bash
npm run dev
```

---

## 📌 Future Improvements

* 🔍 Search & filtering
* 📄 Pagination
* 🔐 Authentication (JWT)
* 🌐 Frontend integration (React)

---

## 👨‍💻 Author

**Uttam Yadav**
💡 Full-Stack Developer | Problem Solver

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share your feedback!
