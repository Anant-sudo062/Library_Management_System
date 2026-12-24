# Library Management System

A full-stack Library Management System designed to simplify library operations, including book management, member records, book issuing, book returning, and transaction tracking.


## About the Project

The Library Management System is being developed to provide an organized way to manage library activities through a web-based application.

The system has an administrator/librarian interface for managing books, maintaining member records, monitoring issued books, tracking returned books, and handling overdue transactions.

## Technology Stack

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Additional Tools & Libraries

- bcryptjs – Password hashing
- dotenv – Environment variable management
- CORS – Cross-origin resource sharing
- Chart.js – Dashboard visualisations (planned)

## Planned Features

- Administrator and librarian authentication
- Dashboard with library statistics
- Add, view, edit, delete and search books
- Manage library members
- Issue and return books
- Track overdue books
- Maintain transaction history
- Track missing books
- Fine tracking
- Monthly checkout and return statistics


## Current Development Progress

- [x] Node.js and npm environment setup
- [x] Backend project initialisation
- [x] Express.js server setup
- [x] Backend dependencies installation
- [x] MongoDB Atlas deployment setup
- [x] Database user and network access configuration
- [x] Mongoose database connection
- [x] Database models and schemas
- [ ] Authentication system
- [ ] Backend API development
- [ ] Frontend development
- [ ] Dashboard and data visualisation
- [ ] Testing and deployment

## How to run the project :

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Anant-sudo062/Library_Management_System.git
```

**2. Navigate to the backend directory**

```bash
cd library-managment-system/backend
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own credentials.

**5. Start the development server**

```bash
npm run dev
```

The backend server should start on:

```text
http://localhost:5000
```

Visit the URL in your browser to check whether the API is running.


## Project Goals

The goal of this project is to develop a functional full-stack application while gaining practical experience with backend development, REST APIs, database management, authentication, and frontend integration.


