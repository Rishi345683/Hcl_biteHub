# BiteHub - Full-Stack Retail Ordering Application

A complete production-ready full-stack web application for a retail ordering system built with Angular, ASP.NET Core, and MySQL.

## 🚀 Quick Start

### Backend (ASP.NET Core)
```bash
cd backend
dotnet restore
dotnet run
```
**API runs at:** `http://localhost:5000`

### Frontend (Angular)
```bash
cd frontend
npm install
npm start
```
**App runs at:** `http://localhost:4200`

---

## 📋 Features

✅ **User Authentication**
- Registration with email validation
- Secure login with password hashing
- Session management with tokens

✅ **Product Catalog**
- Browse products by category (Pizza, Drinks, Bread)
- Real-time stock availability
- Product details: Brand, Packaging, Price

✅ **Shopping Cart**
- Add/remove items
- Adjust quantities
- Persistent storage using localStorage
- Price calculation

✅ **Order Management**
- Place orders with automatic inventory update
- Order validation and stock checking
- Order history and tracking

✅ **Database Integration**
- MySQL database with proper relationships
- Order and order items tracking
- User history management

---

## 🏗️ Architecture

### Frontend (Angular)
```
Components:
├── Register - User registration
├── Login - User authentication
├── Products - Product listing with filters
├── Cart - Shopping cart management
└── Orders - Order history

Services:
├── AuthService - Authentication
├── ProductService - Product operations
└── OrderService - Order management
```

### Backend (ASP.NET Core)
```
Controllers:
├── AuthController - Registration & Login
├── ProductController - Product queries
└── OrderController - Order processing

Services:
├── AuthService - Auth logic
└── OrderService - Order logic

Database:
├── Users
├── Products
├── Orders
└── OrderItems
```

---

## 📱 Pages & Workflows

### 1. Registration Page
**URL:** `http://localhost:4200/register`
- Input: Name, Email, Password
- Output: User account created, redirect to login

### 2. Login Page
**URL:** `http://localhost:4200/login`
- Input: Email, Password
- Output: JWT Token, redirect to products

### 3. Products Page
**URL:** `http://localhost:4200/products`
- Display: All products with filters
- Actions: Add to cart, view details
- Navbar: Cart, Orders, Logout

### 4. Cart Page
**URL:** `http://localhost:4200/cart`
- Display: Cart items, quantities, total
- Actions: Update quantity, remove item, place order
- Validation: Stock check before order

### 5. Orders Page
**URL:** `http://localhost:4200/orders`
- Display: All user orders
- Details: Order ID, date, items, total amount
- Real-time order data

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

POST   /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Products
```
GET    /api/products              → List all products
GET    /api/products/{id}         → Get single product
```

### Orders
```
POST   /api/orders
{
  "userId": 1,
  "items": [
    { "productId": 1, "quantity": 2 }
  ]
}

GET    /api/orders/{userId}       → Get user's orders
```

---

## 💾 Database Schema

### Users Table
```sql
CREATE TABLE Users (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100),
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(255)
);
```

### Products Table
```sql
CREATE TABLE Products (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100),
    Category VARCHAR(50),        -- Pizza, Drink, Bread
    Brand VARCHAR(50),
    Packaging VARCHAR(50),
    Price DECIMAL(10,2),
    Stock INT
);
```

### Orders Table
```sql
CREATE TABLE Orders (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    UserId INT,
    TotalAmount DECIMAL(10,2),
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);
```

### OrderItems Table
```sql
CREATE TABLE OrderItems (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    OrderId INT,
    ProductId INT,
    Quantity INT,
    Price DECIMAL(10,2),
    FOREIGN KEY (OrderId) REFERENCES Orders(Id),
    FOREIGN KEY (ProductId) REFERENCES Products(Id)
);
```

---

## 🔐 Security Features

- **Password Hashing**: SHA-256 hashing for passwords
- **JWT Tokens**: Token-based authentication
- **SQL Injection Prevention**: Parameterized queries via EF Core
- **Email Validation**: Unique email constraint
- **Input Validation**: Server-side validation
- **CORS**: Restricted to frontend origin

---

## 📊 Sample Data

```sql
INSERT INTO Products (Name, Category, Brand, Packaging, Price, Stock) VALUES
('Margherita Pizza', 'Pizza', 'Dominos', 'Box', 199, 10),
('Pepsi', 'Drink', 'PepsiCo', 'Bottle', 50, 20),
('Garlic Bread', 'Bread', 'Dominos', 'Packet', 120, 15);
```

---

## 🛠️ Technologies Used

**Frontend:**
- Angular 16
- TypeScript
- HTML5, CSS3
- RxJS for reactive programming
- HttpClient for API communication

**Backend:**
- ASP.NET Core 6
- Entity Framework Core
- MySQL with Pomelo provider
- JWT Authentication
- RESTful API design

**Database:**
- MySQL 5.7+
- Relational data model
- Auto-increment primary keys

---

## 📦 Project Structure

```
HCL_biteHub/
├── backend/
│   ├── Controllers/
│   ├── Models/
│   ├── Services/
│   ├── Data/
│   ├── DTOs/
│   ├── Program.cs
│   ├── appsettings.json
│   └── BiteHub.API.csproj
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── models/
│   │   └── main.ts
│   ├── angular.json
│   └── package.json
├── database/
│   └── schema.sql
└── SETUP_GUIDE.md
```

---

## 🚀 Deployment

### Backend
```bash
cd backend
dotnet publish -c Release
# Deploy bin/Release/net6.0/publish/ to server
```

### Frontend
```bash
cd frontend
npm run build
# Deploy dist/bitehub-frontend/ to web server
```

---

## 📝 Testing Workflow

1. **Register**: Create new account
2. **Login**: Authenticate user
3. **Browse**: View all products
4. **Add to Cart**: Select items
5. **Checkout**: Review and place order
6. **Verify**: Check stock updates and order history

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in settings |
| Database connection failed | Verify MySQL credentials |
| CORS error | Check backend CORS configuration |
| Module not found | Run `npm install` or `dotnet restore` |
| Stock update not working | Verify order validation logic |

---

## 📚 Documentation

- [Backend Setup](backend/SETUP.md)
- [Frontend Setup](frontend/README.md)
- [Complete Setup Guide](SETUP_GUIDE.md)

---

## 👤 Default Test Credentials

After running seed data:
- **Email**: test@example.com
- **Password**: password123

---

## 🎯 Future Enhancements

- Email notifications for orders
- Payment gateway integration
- Admin dashboard
- Order tracking and delivery status
- Discount coupons
- User reviews and ratings
- Search functionality
- Advanced analytics

---

## 📞 Support

Refer to the setup guides and documentation for detailed instructions.

---

**Happy Ordering with BiteHub! 🍕🥤🍞**
