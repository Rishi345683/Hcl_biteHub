## BiteHub - Complete Setup Guide

This guide will help you set up the entire BiteHub retail ordering system.

### Prerequisites

1. **Windows/Mac/Linux**
2. **.NET 6 SDK or higher** - Download from https://dotnet.microsoft.com/download
3. **Node.js (v16+)** - Download from https://nodejs.org/
4. **MySQL Server** - Download from https://dev.mysql.com/downloads/
5. **MySQL Workbench** (Optional) - For database management

---

## Step 1: Database Setup

### 1.1 Create Database
Open MySQL Command Line or MySQL Workbench and run:

```sql
CREATE DATABASE IF NOT EXISTS retail_db;
USE retail_db;

CREATE TABLE Users (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100),
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(255)
);

CREATE TABLE Products (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100),
    Category VARCHAR(50),
    Brand VARCHAR(50),
    Packaging VARCHAR(50),
    Price DECIMAL(10,2),
    Stock INT
);

CREATE TABLE Orders (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    UserId INT,
    TotalAmount DECIMAL(10,2),
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE OrderItems (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    OrderId INT,
    ProductId INT,
    Quantity INT,
    Price DECIMAL(10,2)
);

INSERT INTO Products (Name, Category, Brand, Packaging, Price, Stock) VALUES
('Margherita Pizza', 'Pizza', 'Dominos', 'Box', 199, 10),
('Pepsi', 'Drink', 'PepsiCo', 'Bottle', 50, 20),
('Garlic Bread', 'Bread', 'Dominos', 'Packet', 120, 15);
```

---

## Step 2: Backend Setup (ASP.NET Core)

### 2.1 Open Terminal/PowerShell
Navigate to the backend folder:
```bash
cd e:\HCL_biteHub\backend
```

### 2.2 Restore Dependencies
```bash
dotnet restore
```

### 2.3 Update Connection String
Edit `appsettings.json` and update MySQL credentials if needed:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=retail_db;User=root;Password=YOUR_PASSWORD;TreatTinyAsBoolean=false;"
}
```

### 2.4 Run the Backend
```bash
dotnet run
```

The API will run at: `http://localhost:5000`
Swagger UI: `https://localhost:5001/swagger`

---

## Step 3: Frontend Setup (Angular)

### 3.1 Open New Terminal/PowerShell
Navigate to the frontend folder:
```bash
cd e:\HCL_biteHub\frontend
```

### 3.2 Install Dependencies
```bash
npm install
```

### 3.3 Run the Frontend
```bash
npm start
```

The application will open at: `http://localhost:4200`

---

## Testing the Application

### 1. Register a New User
- Go to `http://localhost:4200`
- Click "Register here"
- Fill in Name, Email, and Password
- Click Register

### 2. Login
- Enter your email and password
- Click Login

### 3. Browse Products
- View all products displayed in cards
- Filter by category if needed
- Select quantity and add to cart

### 4. Place Order
- Go to Cart page
- Review items
- Click "Place Order"
- Check inventory updates

### 5. View Orders
- Click "My Orders" in navbar
- See all your previous orders

---

## API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Products
```
GET /api/products
GET /api/products/{id}
```

### Orders
```
POST /api/orders
GET /api/orders/{userId}
```

---

## Troubleshooting

### Backend Issues
1. **Port already in use**: Change port in `launchSettings.json`
2. **Database connection error**: Verify MySQL credentials in `appsettings.json`
3. **Missing dependencies**: Run `dotnet restore`

### Frontend Issues
1. **Module not found**: Run `npm install`
2. **Port 4200 in use**: Run `ng serve --port 4300`
3. **API connection error**: Check backend is running at http://localhost:5000

### MySQL Issues
1. **Can't connect**: Verify MySQL service is running
2. **Wrong password**: Re-enter password in connection string
3. **Database not found**: Run the CREATE DATABASE script

---

## Project Structure

```
HCL_biteHub/
├── backend/                 # ASP.NET Core API
│   ├── Controllers/        # API endpoints
│   ├── Models/             # Data models
│   ├── Services/           # Business logic
│   ├── Data/               # Database context
│   ├── DTOs/               # Data transfer objects
│   ├── Program.cs          # Entry point
│   ├── appsettings.json    # Configuration
│   └── BiteHub.API.csproj  # Project file
│
├── frontend/               # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # UI components
│   │   │   ├── services/   # API services
│   │   │   └── models/     # Data models
│   │   ├── index.html      # Main HTML
│   │   └── main.ts         # Entry point
│   ├── package.json        # Dependencies
│   └── angular.json        # Angular config
│
└── database/               # Database scripts
    └── schema.sql          # Database schema
```

---

## Production Deployment

### Backend Deployment
```bash
cd backend
dotnet publish -c Release
# Deploy the contents of bin\Release\net6.0\publish\ to your server
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy the contents of dist/bitehub-frontend/ to your web server
```

---

## Development Tips

1. **Keep both servers running** during development
2. **Check browser console** for frontend errors
3. **Check backend logs** for API issues
4. **Use Swagger UI** to test API endpoints
5. **Use browser DevTools** to debug frontend

---

## Support

For issues or questions, check:
- Backend SETUP.md: `backend/SETUP.md`
- Frontend README.md: `frontend/README.md`
- MySQL Documentation: `https://dev.mysql.com/doc/`
- Angular Documentation: `https://angular.io/docs`
- ASP.NET Core Documentation: `https://docs.microsoft.com/en-us/dotnet/core/`
