<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <br />
  
  <h1>🍔 FoodMan Deluxe</h1>
  <p><strong>A Modern Full-Stack MERN Food Ordering and Restaurant Management System</strong></p>

  <p>
    <a href="#features">Features</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#api-overview">API</a> •
    <a href="#installation-guide">Installation</a>
  </p>

  <p>
    <img alt="GitHub License" src="https://img.shields.io/badge/License-MIT-blue.svg" />
    <img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/username/FoodMan-Deluxe?style=social" />
    <img alt="GitHub forks" src="https://img.shields.io/github/forks/username/FoodMan-Deluxe?style=social" />
    <img alt="GitHub issues" src="https://img.shields.io/github/issues/username/FoodMan-Deluxe" />
  </p>
</div>

---

## 📖 Project Description

**FoodMan Deluxe** is a modern, full-stack restaurant management and online food ordering platform designed to digitize restaurant operations and elevate the customer experience. 

Built on the robust MERN stack, the application provides intuitive, distinct interfaces for both customers and administrators. Customers can seamlessly browse menus, place orders, reserve tables, utilize promotional coupons, and manage their digital wallets. Meanwhile, restaurant administrators gain access to a powerful, centralized dashboard to efficiently oversee menus, track orders in real-time, handle reservations, manage promotional campaigns, and control user access.

The platform is engineered with scalability, security, and long-term maintainability as core priorities, making it a comprehensive solution for modern restaurant operations.

---

## 🎯 Project Objectives

### The Business Problem
Traditional restaurant operations—relying on phone orders, manual reservations, and paper-based tracking—are prone to human error, inefficiency, and fragmented customer data. Lack of a unified system leads to delayed orders, missed reservations, and an inability to build customer loyalty through data-driven promotions.

### The Importance of Digital Restaurant Management
Digitizing these processes centralizes operations, providing a single source of truth for inventory, sales, and customer interactions. It allows restaurants to scale operations, reduce overhead costs, and adapt to the increasing consumer demand for online convenience.

### Improving Experience and Efficiency
- **For Customers:** Offers a friction-free, intuitive interface for ordering, table booking, and payments, leading to higher satisfaction and repeat business.
- **For Restaurants:** Automates order intake, streamlines kitchen workflows, and provides actionable insights through the admin dashboard, significantly boosting operational efficiency and reducing errors.

---

## 🛠️ Technology Stack

### Frontend 🖥️
*   **React.js** - UI Library
*   **Vite** - Next Generation Frontend Tooling
*   **Tailwind CSS** - Utility-first CSS Framework
*   **React Router DOM** - Declarative Routing
*   **Axios** - Promise-based HTTP Client
*   **React Hot Toast** - Smoking hot notifications
*   **Lucide React & React Icons** - Iconography

### Backend ⚙️
*   **Node.js** - JavaScript Runtime
*   **Express.js** - Web Application Framework

### Database 🗄️
*   **MongoDB** - NoSQL Document Database
*   **Mongoose** - Elegant MongoDB object modeling for Node.js

### Security & Authentication 🔒
*   **JSON Web Tokens (JWT)** - Stateless authentication
*   **bcryptjs** - Password hashing

---

## ✨ Features

<table>
<tr>
<th>👤 Customer Features</th>
<th>🛡️ Admin Features</th>
</tr>
<tr>
<td>

- **Secure Authentication:** Registration & Login
- **Menu Exploration:** Browse & Search Food Items
- **Order Management:** Add to Cart, Place Orders, Track Status
- **Order History:** View past transactions
- **Digital Wallet:** Manage funds securely
- **Promotions:** Apply discount coupons
- **Reservations:** Book tables online
- **Responsive UI:** Optimized for all devices

</td>
<td>

- **Admin Authentication:** Secure portal access
- **Analytics Dashboard:** Overview of operations
- **Food & Category Management:** Create, update, delete menu items
- **Order Management:** Update order statuses
- **Reservation Management:** Approve/reject table bookings
- **Coupon Management:** Create and track promotional codes
- **User & Wallet Management:** Oversee customer accounts
- **Statistics Dashboard:** Key performance metrics

</td>
</tr>
</table>

---

## 🏗️ Architecture

The application follows a standard Client-Server architecture utilizing the MERN stack.

```mermaid
graph TD
    Client[React Client SPA]
    API[RESTful API]
    Server[Node.js + Express Server]
    DB[(MongoDB)]

    Client <-->|JSON via HTTP| API
    API <-->|Route Handlers & Middleware| Server
    Server <-->|Mongoose ODM| DB
```

### Request-Response Flow
1.  **Client Request:** A user interacts with the React frontend (e.g., placing an order). The client application constructs an HTTP request (GET, POST, PUT, DELETE) and sends it via Axios.
2.  **API Gateway & Middleware:** The Express server receives the request. Middleware functions intercept it to validate payloads, verify JWT authentication tokens, and check role-based authorization (e.g., ensuring only admins access admin routes).
3.  **Controller Logic:** If the request passes middleware checks, it is routed to the appropriate controller. The controller executes the business logic (e.g., calculating total cost, checking wallet balance).
4.  **Database Interaction:** The controller interacts with MongoDB via Mongoose models to read, create, update, or delete documents.
5.  **Response:** The database returns the operation result to the controller, which formats a JSON response and sends it back through the API to the client. The React application then updates the UI based on this response.

---

## 📂 Folder Structure

```text
FoodMan-Deluxe/
├── client/                     # React Frontend
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Images, icons, etc.
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # Global state management
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Route views (Home, Admin, etc.)
│   │   ├── services/           # API call functions (Axios)
│   │   ├── utils/              # Helper functions
│   │   ├── App.jsx             # Main application component
│   │   └── main.jsx            # Entry point
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── server/                     # Node.js/Express Backend
    ├── controllers/            # Route business logic
    ├── middleware/             # Auth, error handling, validation
    ├── models/                 # Mongoose database schemas
    ├── routes/                 # Express API routes
    ├── config/                 # Database connection, env config
    ├── utils/                  # Helper functions (token generation, etc.)
    ├── .env                    # Environment variables (not tracked)
    └── server.js               # Application entry point
```

---

## 🗄️ Database Design

The MongoDB database utilizes Mongoose schemas to ensure data integrity across several core collections:

*   **Users:** Stores customer and admin account details, including hashed passwords, roles (user/admin), and contact information.
*   **Foods:** Represents the restaurant's menu inventory. Contains details like name, description, price, category, image URL, and availability status.
*   **Orders:** Tracks customer orders. Contains references to the User, an array of Food items (with quantities and prices), order status (pending, preparing, delivered), shipping address, and payment status.
*   **Coupons:** Manages promotional discounts. Stores the coupon code, discount percentage/amount, expiration date, and usage limits.
*   **Reservations:** Handles table bookings. Contains the User reference, date, time, party size, and reservation status (confirmed, pending, cancelled).
*   **Wallet:** Manages user digital funds. Tracks the current balance and transaction history (deposits, deductions for orders) linked to specific Users.

---

## 🔐 Authentication Flow

The application implements a robust, stateless authentication system using JSON Web Tokens (JWT).

1.  **Registration:** User submits details. The server hashes the password using `bcryptjs` before storing the user document in MongoDB.
2.  **Login:** User submits credentials. The server compares the hashed password. If valid, a JWT is generated containing the user ID and role, signed with a secret key.
3.  **Token Delivery:** The JWT is sent back to the client and stored securely (e.g., HTTP-only cookies or local storage).
4.  **Protected Routes:** For subsequent API requests requiring authentication, the client sends the JWT in the Authorization header (`Bearer <token>`).
5.  **Role-Based Authorization:** Express middleware intercepts requests to protected routes. It verifies the JWT signature. If valid, it extracts the user role. Admin-only routes execute an additional check to ensure the role is 'admin' before proceeding to the controller.

---

## 🔌 API Overview

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Authenticate user and return JWT |
| `GET` | `/api/users/profile` | Get current logged-in user profile |
| `GET` | `/api/foods` | Retrieve all available food items |
| `POST` | `/api/foods` | (Admin) Create a new food menu item |
| `GET` | `/api/orders/myorders` | Get order history for the logged-in user |
| `POST` | `/api/orders` | Place a new food order |
| `PUT` | `/api/orders/:id/status`| (Admin) Update the status of an order |
| `POST` | `/api/reservations` | Submit a table reservation request |
| `GET` | `/api/wallet/balance` | Retrieve current user's wallet balance |
| `POST` | `/api/coupons/validate`| Validate a coupon code and return discount |

*(This is a subset of the full API. All endpoints are protected with appropriate authentication middleware.)*

---

## 🚀 Installation Guide

### Prerequisites
Make sure you have the following installed on your machine:
*   [Git](https://git-scm.com/)
*   [Node.js](https://nodejs.org/) (v16.x or higher)
*   [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas URI)
*   [npm](https://www.npmjs.com/) (usually installed with Node.js)

### 1. Clone Repository
```bash
git clone https://github.com/username/FoodMan-Deluxe.git
cd FoodMan-Deluxe
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the `server` directory using the provided template (see Environment Variables section below).

### 5. Run Backend Server
```bash
# Inside the server directory
npm run dev
```

### 6. Run Frontend Application
```bash
# Open a new terminal, navigate to the client directory
cd client
npm run dev
```

### 7. Open Browser
Navigate to `http://localhost:5173` (or the port specified by Vite) to view the application.

---

## ⚙️ Environment Variables

Create a `.env` file in the `/server` root directory.

```env
# Server Port
PORT=5000

# MongoDB Connection String (Local or Atlas)
MONGODB_URI=mongodb://localhost:27017/foodman_deluxe

# JWT Secret Key (Use a strong, random string in production)
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=30d

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

---

## 📸 Screenshots

*(Replace the placeholders below with actual project screenshots)*

<details>
  <summary><b>Home Page</b></summary>
  <p><img src="placeholder_home.png" alt="Home Page"></p>
</details>

<details>
  <summary><b>Menu & Ordering</b></summary>
  <p><img src="placeholder_menu.png" alt="Menu"></p>
</details>

<details>
  <summary><b>Cart & Checkout</b></summary>
  <p><img src="placeholder_cart.png" alt="Cart"></p>
</details>

<details>
  <summary><b>Admin Dashboard</b></summary>
  <p><img src="placeholder_dashboard.png" alt="Dashboard"></p>
</details>

<details>
  <summary><b>Wallet System</b></summary>
  <p><img src="placeholder_wallet.png" alt="Wallet"></p>
</details>

---

## 🛡️ Security Features

*   **JWT Authentication:** Secure, stateless sessions preventing session hijacking.
*   **Password Hashing:** `bcryptjs` ensures plain-text passwords are never stored in the database.
*   **Protected Routes:** Frontend and Backend route protection to prevent unauthorized access.
*   **Role-Based Access Control (RBAC):** Strict separation of concerns between standard Users and Administrators.
*   **Input Validation:** Backend validation to sanitize user inputs and prevent NoSQL injection.
*   **CORS Configuration:** Restricts API access to trusted origins.

---

## ⚡ Performance Optimizations

*   **Vite Build System:** Ensures highly optimized, minified production builds.
*   **Reusable Components:** Follows DRY (Don't Repeat Yourself) principles to keep the React component tree lean.
*   **MongoDB Indexing:** Applied indexes on frequently queried fields (e.g., User IDs, Order statuses) for faster retrieval.
*   **Tailwind CSS Purging:** Removes unused CSS classes, resulting in a microscopic CSS bundle size in production.
*   **Efficient State Management:** Minimized unnecessary re-renders using optimized React hooks.

---

## 🚧 Challenges Faced During Development

*   **Managing Complex State:** Handling the cart state across different components and syncing it with the digital wallet calculation required careful context management.
*   **Designing MongoDB Schemas:** Architecting the `Order` schema to handle varying arrays of food items while maintaining references to the user and their payment status was a complex data modeling task.
*   **Role-Based Access:** Ensuring that the admin dashboard was completely isolated from standard users required strict middleware configuration on the backend and route guards on the frontend.
*   **Responsive UI Design:** Ensuring complex tables (like order history and admin data tables) remained readable and functional on mobile devices using Tailwind CSS.

---

## 🎓 What I Learned

Building FoodMan Deluxe significantly enhanced my skills in:
*   Architecting and deploying a complete Full-Stack MERN application from scratch.
*   Implementing secure authentication flows using JWTs and HTTP headers.
*   Designing scalable NoSQL database schemas for real-world business scenarios.
*   Creating a robust REST API capable of handling complex relational data logic.
*   Building dynamic, highly responsive user interfaces using modern React patterns and Tailwind CSS.

---

## 🚀 Why This Project Stands Out

FoodMan Deluxe goes beyond a simple CRUD application. It simulates real business logic by integrating features like a **Digital Wallet**, **Coupon Validation**, and **Table Reservations** alongside standard ordering. 

It demonstrates a deep understanding of:
*   **Full Stack Integration:** Seamless communication between a React client and Node/Express server.
*   **Advanced Authentication & Authorization:** Managing distinct user roles securely.
*   **Scalable Architecture:** A clean folder structure and modular codebase ready for production deployment.
*   **Modern UI/UX:** A premium aesthetic built with Tailwind CSS that rivals commercial applications.

---

## 🔮 Future Improvements

*   **Payment Gateway Integration:** Integrate Stripe or PayPal for real fiat currency transactions.
*   **Real-Time Order Tracking:** Implement Socket.io for live order status updates for customers.
*   **Cloud Image Upload:** Integrate Cloudinary or AWS S3 for robust food image management.
*   **Email Verification & OTP:** Enhance security with email confirmations and password resets via SendGrid or Nodemailer.
*   **Analytics Dashboard:** Add graphical charts (e.g., Chart.js) to the Admin dashboard for sales trends.
*   **Docker Deployment:** Containerize the application for easier deployment pipelines.
