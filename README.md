# 🌍 TripVault

TripVault is a MERN Stack travel journal application that allows users to securely manage and share their travel memories. Users can register, log in, create trips, upload trip photos using Cloudinary, edit or delete trips, and explore travel experiences through a public profile.

---

## 🚀 Features

- 🔐 Secure User Authentication using JWT
- 👤 User Registration & Login
- ➕ Create New Trips
- ✏️ Edit Trip Details
- 🗑️ Delete Trips
- 📷 Upload Trip Photos with Cloudinary
- 🖼️ Automatic Cover Image Selection
- 🖼️ Display Trip Cover Images
- 🌐 Public Travel Profile (View User Trips)
- 🔒 Protected Routes
- ☁️ MongoDB Atlas Database Integration

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Multer
- Cloudinary

---

## 📂 Project Structure

```
TripVault
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── config
│   └── index.js
│
├── screenshots
│   ├── Login.jpg.png
│   ├── Dashboard.jpg.png
│   └── public-profile.jpg.png
│
└── README.md
```

---

## 📸 Screenshots

### 🔐 Login Page

![Login](screenshots/Login.jpg.png)

---

### 🏠 Dashboard

![Dashboard](screenshots/Dashboard.jpg.png)

---

### 🌐 Public Travel Profile

![Public Profile](screenshots/public-profile.jpg.png)

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/keerthi2210-sys/TripVault.git
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **server** folder and add the following:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

CLOUDINARY_API_KEY=your_cloudinary_api_key

CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## 🌟 Week 3 Enhancements

- ✅ Cloudinary Image Upload
- ✅ Automatic Cover Image Selection
- ✅ Multiple Trip Photos Support
- ✅ Public Travel Profile
- ✅ Responsive Dashboard UI
- ✅ MongoDB Atlas Integration

---

## 👩‍💻 Author

**Keerthana Rani**

MCA Student | MERN Stack Developer

GitHub Profile: https://github.com/keerthi2210-sys

---

## 📜 License

This project was developed as part of the **CodGen Virtual Internship Program** for educational and learning purposes.
