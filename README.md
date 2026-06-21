# PropSpace - Premium Real-Time Property Listing App

PropSpace is a real-time web application where users can list, view, update, and delete properties for rent or sale. The application includes user authentication, dynamic search filters, a user dashboard to manage personal property portfolios, and user account management profile settings.

---

## 🌟 Key Features

*   **Public Search Feed**: Anyone can search and filter properties by city, price range, or property type (Apartment, House, Studio).
*   **Dual-Database Adapter (Zero-Setup)**: Features automatic database detection. It connects to **MongoDB using Mongoose** by default. If MongoDB is not running locally or configured, it automatically switches to a local **JSON Database** (`db.json`) fallback. **All features (CRUD, password salting, profile management, JWT tokens) remain 100% operational.**
*   **Protected Access & Route Guards**: Secured via JWT authorization. Unauthorized users are blocked on the server-side and redirected back to the login terminal on the client-side.
*   **User Dashboard**: A dedicated private feed ("My Listings") allowing authors to add, update, and permanently delete listings.
*   **Account Settings**: Users can edit their display name, phone number, and avatar link.
*   **Security Adjustments**: Users can safely update their passwords by verifying their old password first.
*   **Premium Visual Aesthetics**: Custom Vanilla CSS featuring HSL-tailored dark modes, responsive grids, micro-animations, Outfit typography, and glassmorphism.

---

## 🛠️ Architecture & Best Practices

### Backend Architecture
*   **Routes Layer**: Map RESTful endpoints (GET, POST, PUT, DELETE), parse parameters, and trigger validation and auth middleware.
*   **Controller / Service Layer**: Implement business logic validation (e.g. check email uniqueness, compare passwords, verify property ownership).
*   **Data Repository Layer**: Decouple database interactions using a Repository Pattern, resolving calls via Mongoose or the JSON File system.

### Frontend Architecture
*   **React Context**: Expose session details via `AuthContext` to avoid prop-drilling.
*   **HTTP Interceptors**: Centralized API wrapper (`api.js`) automatically attaches JWT tokens to outgoing requests and catches `401 Unauthorized` responses to clear invalid sessions.
*   **Asynchronous UX State Handlers**: Provides explicit, polished feedback states for `Loading...`, `Empty Results`, and `Network Errors` instead of breaking page layouts.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18+ recommended) installed.

### 1. Install Dependencies
Run the installation command from the project root directory. This installs packages in the root, backend, and frontend folders:
```bash
npm run install-all
```

### 2. Start the Application
To run both the backend API server and the frontend client concurrently, run:
```bash
npm run dev
```
*   **Backend API**: http://localhost:5000/api
*   **Frontend Client**: http://localhost:5173/

*(Note: The app will print a console log indicating if it is running in MongoDB or JSON fallback mode).*

---

## 🧪 Running Automated Tests

A native, zero-dependency integration test is provided in the backend folder. It spins up the Express server on a test port (5050), forces local JSON mode, and validates all functional requirements (auth, hashes, profile updates, secure password change, property CRUD, search filters, and unauthorized cross-user modifications).

To run the integration tests:
```bash
# From the project root:
npm run dev:backend # Start backend first (optional, as the test script spins its own port)
# Or run tests directly:
node backend/test-backend.js
```

---

## 📁 Repository Structure
```
propspace/
├── backend/                  # Node.js + Express API
│   ├── config/               # Database auto-configuration (db.js)
│   ├── controllers/          # Operations controllers (auth, user, properties)
│   ├── middleware/           # JWT guard and validation schemas
│   ├── models/               # Mongoose User and Property schemas
│   ├── repositories/         # Abstract repositories + local JSON DB mock engine
│   ├── routes/               # Express endpoints routers
│   ├── test-backend.js       # Integration test suite
│   ├── index.js              # Server entry point
│   └── .env                  # Port & keys configuration
├── frontend/                 # Vite + React Client
│   ├── src/
│   │   ├── components/       # Reusable Navbar, PropertyCard, Modal, Toast
│   │   ├── context/          # Auth Context Provider
│   │   ├── pages/            # Home, Dashboard, Profile, PropertyDetail, Login
│   │   ├── utils/            # Centered API client + interceptor
│   │   ├── App.jsx           # Routing paths & main layout
│   │   ├── index.css         # Token system & theme styles
│   │   └── main.jsx
│   └── index.html            # Main HTML with SEO metadata
├── README.md                 # Setup manual
└── package.json              # Root concurrent scripts
```
