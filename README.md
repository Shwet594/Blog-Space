# Blog-Space 📝

A full-stack blog application built with Node.js, Express, MongoDB, and EJS where users can register, login, create posts, like posts, and manage their profile.

---

## 🚀 Features

* User authentication (Register/Login/Logout)
* JWT-based login system
* Create blog posts
* Like / Unlike posts
* Edit & delete posts
* User profile with posts
* MongoDB data persistence
* EJS templating for frontend rendering

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** EJS, HTML, CSS
* **Database:** MongoDB + Mongoose
* **Authentication:** JWT (JSON Web Token)
* **Password Security:** bcrypt
* **Environment Variables:** dotenv

---

## 📁 Project Structure

```
Blog-Space/
│
├── Models/
│   ├── user.js
│   └── post.js
│
├── views/        # EJS templates
├── public/       # CSS/JS assets
├── app.js        # Main server file
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone repository

```bash id="c1k9lm"
git clone https://github.com/Shwet594/Blog-Space.git
cd Blog-Space
```

### 2. Install dependencies

```bash id="x2p8qw"
npm install
```

### 3. Create `.env` file

```env id="v9k3ls"
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run project

```bash id="r4t8we"
node app.js
```

Server runs on:

```
http://localhost:3000
```

---

## 🌐 Deployment

Deployed using Render.

---

## 🔐 Authentication Flow

* Passwords hashed using **bcrypt**
* JWT stored in cookies
* Protected routes using middleware (`isLoggedIn`)

---

## 🧠 Key Routes

* `/register` → Create account
* `/login` → Login user
* `/profile` → User dashboard
* `/blogs` → All posts
* `/post` → Create post
* `/Like/:id` → Like/unlike post
* `/edit/:id` → Edit post
* `/delete/:id` → Delete post

---

## ✨ Author

* Shwet594
