# Authentication System

A full-stack authentication system with C# backend and HTML/CSS/JavaScript frontend.

## Project Structure

```
Spaced-themed-game/
├── AuthAPI/              # C# ASP.NET Core Web API
│   ├── Models/          # Data models
│   ├── Data/            # Database context
│   └── Program.cs       # Main application file
└── frontend/            # HTML/CSS/JavaScript frontend
    ├── signup.html
    ├── login.html
    ├── styles.css
    ├── signup.js
    └── login.js
```

## Features

- **User Registration**: Create new accounts with username, email, and password
- **User Login**: Authenticate users with email and password
- **Password Hashing**: Secure password storage using SHA256
- **SQLite Database**: Lightweight database for storing user data
- **CORS Enabled**: Cross-origin requests allowed for frontend-backend communication
- **Responsive Design**: Modern, gradient-styled UI

## Setup Instructions

### Backend (C# API)

1. Navigate to the AuthAPI directory:
   ```bash
   cd AuthAPI
   ```

2. Run the application:
   ```bash
   dotnet run
   ```

3. The API will start on `http://localhost:5000` (or `https://localhost:5001` for HTTPS)

### Frontend

1. Open the frontend directory in a terminal

2. Start a local web server. You can use Python's built-in server:
   ```bash
   cd frontend
   python3 -m http.server 8080
   ```

3. Open your browser and navigate to `http://localhost:8080/signup.html`

## API Endpoints

### POST /api/auth/signup
Register a new user
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### POST /api/auth/login
Login an existing user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Technologies Used

- **Backend**: ASP.NET Core 8.0, Entity Framework Core, SQLite
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: SHA256 password hashing

## Notes

- The database file `auth.db` will be created automatically in the AuthAPI directory
- User emails and usernames are unique
- Passwords must be at least 6 characters long
- CORS is configured to allow all origins for development purposes
