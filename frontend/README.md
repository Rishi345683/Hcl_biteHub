# BiteHub Frontend - Angular Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Angular CLI

## Installation

1. **Install Node.js dependencies**
   ```bash
   npm install
   ```

2. **Install Angular CLI (if not already installed)**
   ```bash
   npm install -g @angular/cli
   ```

3. **Update Backend API URL (if needed)**
   - Open `src/app/services/*.ts` files
   - Update `apiUrl` if your backend is running on a different port

## Running the Application

**Development Server**
```bash
npm start
# or
ng serve
```

The application will be available at `http://localhost:4200`

**Production Build**
```bash
npm run build
# or
ng build --configuration production
```

## Features

- **Registration**: Create new user account
- **Login**: Authenticate with email and password
- **Product Catalog**: Browse products by category (Pizza, Drink, Bread)
- **Shopping Cart**: Add items and manage quantities
- **Place Orders**: Place orders with automatic inventory management
- **Order History**: View all previous orders

## Project Structure

```
src/
├── app/
│   ├── components/          # Angular components
│   │   ├── register.component.*
│   │   ├── login.component.*
│   │   ├── products.component.*
│   │   ├── cart.component.*
│   │   └── orders.component.*
│   ├── services/            # API services
│   │   ├── auth.service.ts
│   │   ├── product.service.ts
│   │   └── order.service.ts
│   ├── models/              # Data models
│   │   └── models.ts
│   ├── app-routing.module.ts
│   ├── app.module.ts
│   └── app.component.*
├── assets/                  # Static assets
├── index.html              # Main HTML
├── main.ts                 # Entry point
└── styles.css              # Global styles
```

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api`

**Endpoints Used:**
- `POST /auth/register` - Register
- `POST /auth/login` - Login
- `GET /products` - Get all products
- `POST /orders` - Place order
- `GET /orders/{userId}` - Get user orders

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
