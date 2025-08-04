# Blog Web Application

A simple blog web app built with **Node.js**, **Express**, and **EJS**. This app allows users to add, view, edit, and delete blog posts using in-memory storage (no database is used).

---

## 📦 Features

- ✍️ Create blog posts with a title and content  
- 👀 View all submitted blog posts
- 👷‍♂️ Do edits to the selected blog
- 🗑️ Delete individual posts directly  

---

## 📁 Folder Structure
```
blog-web-app
├── node_modules/
├── public/
│ └── styles/
│ └── main.css
├── views/
│ ├── partials/
│ │ ├── header.ejs
│ │ └── footer.ejs 
│ ├── addPost.ejs # Form to add new blog post
│ ├── editPost.ejs # Editing blog posts
│ ├── index.ejs # Landing page
│ └── viewPost.ejs # View & delete blog posts
├── index.js # Main server logic
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Getting Started

### Install Dependencies

    npm install

### Run the Server

    node index.js

Then visit: http://localhost:3000

---

## 🔧 Tech Stack

- Node.js
- Express.js
- EJS (Embedded JavaScript templates)
- Body-parser (for form parsing)
- HTML & CSS

---

## 📌 Notes

- Data is stored in-memory in an array, so all posts are lost when the server restarts.
- No database is used
- Unique blog IDs are generated incrementally

---
