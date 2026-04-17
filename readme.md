# 🚀 Job Portal Platform

A full-stack, modern, and high-performance Job Portal application built to seamlessly connect talented students/professionals with leading recruiters. 

## ✨ Features

- **🎓 Student Dashboard:** Create an account, browse through 5,000+ available job listings globally, apply to your dream roles, and track applications.
- **🏢 Recruiter Dashboard:** Review incoming applicants, post new job openings, and manage company listings effortlessly.
- **🔍 Advanced Search:** Easily filter jobs by title, relevant skills, and city (featuring dedicated databases for Hyderabad, Chennai, Mumbai, and Delhi ensuring localized accurate results).
- **🔒 Secure Authentication:** Role-based secure access separating permissions cleanly for Students and Recruiters.
- **💅 Beautiful UI/UX:** Designed with a premium, responsive glassmorphism aesthetic complete with dynamic hover effects and micro-animations.
- **🗄️ Robust Backend:** Node.js, Express.js, and MongoDB backend ensuring a highly scalable architecture equipped with rapid data seeding capabilities.

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS, React Router, Lucide React (Icons)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcrypt

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and a running instance of [MongoDB](https://www.mongodb.com/) installed on your machine.

### 1. Repository Setup

Clone the repository and enter the directory:

```bash
git clone https://github.com/pranaychowdary005/project.git
cd jobportal
```

### 2. Backend Installation

Navigate strictly into the backend directory and install all required dependencies:

```bash
cd backend
npm install
```

Make sure to set up your `.env` file directly inside the `backend` folder:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_super_secret_key
```

**Seed the Database (Highly Recommended)**
We include a powerful seeder script configured to instantly generate and insert over **5,000 diverse dummy jobs** into your MongoDB database so testing is painless.
```bash
npm run seed
```

Start the backend development server:
```bash
npm run dev
```

### 3. Frontend Installation

Open a brand-new terminal window, move to the frontend folder, and install the UI dependencies:

```bash
cd frontend
npm install
```

Start the frontend React environment:
```bash
npm start
```

Your browser should automatically open, and the job portal will be running locally at `http://localhost:3000`.

## 🤝 Contributing
Contributions, issues, and feature requests are always welcome! Feel free to open an issue or submit a pull request if you want to improve this platform.

## 📝 License
This project is open-source and free to be used/modified.
