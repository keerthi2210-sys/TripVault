# 🌍 TripVault - Travel Memory Journal

TripVault is a MERN stack based travel memory journal application that helps users create, manage, and share their travel experiences. Users can register, login securely, create trips, upload travel photos, update trip details, delete memories, and view public traveller profiles.

The application uses JWT authentication for security, MongoDB Atlas for data storage, and Cloudinary for image management. The frontend is deployed using Vercel and the backend is deployed using Render.

---

## 🚀 Live Demo

**Frontend:**  
https://trip-vault-swart.vercel.app/

**Backend API:**  
https://tripvault-bmyx.onrender.com

---

## ✨ Features

### 🔐 User Authentication
- User registration and login
- JWT-based authentication
- Protected user routes
- Secure logout

### 🧳 Trip Management
- Create new trips
- View personal trips
- Edit trip details
- Delete trips
- Manage user-specific travel memories

### 📸 Image Upload
- Upload travel photos
- Store images using Cloudinary
- Display trip images

### 👤 Public Profile
- View traveller profiles
- Explore shared travel memories

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router
- Axios
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- Mongoose

### Database & Storage
- MongoDB Atlas
- Cloudinary

### Deployment
- Vercel
- Render

### Tools
- Git & GitHub
- VS Code
- Thunder Client

---

## 📂 Project Structure

```
TripVault
│
├── client          # React Frontend
│
├── server          # Node.js Backend
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/keerthi2210-sys/TripVault.git
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
npm start
```

---

## 🔑 Environment Variables

### Backend (.env)

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)

```
VITE_API_URL=your_backend_url
```

---

## 🔄 Application Workflow

1. User creates an account
2. User logs in securely
3. User creates and manages travel memories
4. Images are uploaded to Cloudinary
5. Trip details are stored in MongoDB
6. Users can share their travel experiences through public profiles

---

## 📸 Screenshots

### Login Page
![Login Page](images/login.png)

### Dashboard
![Dashboard](images/dashboard.png)

### Create Trip
![Create Trip](images/create-trip.png)

### Public Profile
![Profile](images/profile.png)

## 🔮 Future Enhancements

- AI-based travel recommendations
- Google Maps integration
- Social features like comments and likes
- Mobile application
- Smart trip planning assistant

---

## 👩‍💻 Developed By

**Keerthana Rani**

MCA Student | MERN Stack Developer

---

## 📜 License

This project is developed for educational and portfolio purposes.
