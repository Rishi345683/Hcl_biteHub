# 🔍 Verification Checklist - BiteHub Application

Use this checklist to verify all components are working correctly.

---

## ✅ Pre-Setup Requirements

- [ ] .NET 6 SDK installed: `dotnet --version`
- [ ] Node.js v16+ installed: `node --version`
- [ ] MySQL Server running: `mysql -u root -p` (connects successfully)
- [ ] Database 'retail_db' created
- [ ] Database tables created (Users, Products, Orders, OrderItems)
- [ ] Sample products inserted

---

## ✅ Backend Verification

### 1. Restore Dependencies
```bash
cd backend
dotnet restore
```
- [ ] No errors during restore
- [ ] NuGet packages downloaded

### 2. Run Backend
```bash
dotnet run
```
- [ ] No compilation errors
- [ ] Message: "Now listening on: http://localhost:5000"
- [ ] Message: "Now listening on: https://localhost:5001"

### 3. Test Swagger UI
- [ ] Open: `https://localhost:5001/swagger`
- [ ] Page loads successfully
- [ ] All endpoints visible:
  - [ ] POST /api/auth/register
  - [ ] POST /api/auth/login
  - [ ] GET /api/products
  - [ ] GET /api/products/{id}
  - [ ] POST /api/orders
  - [ ] GET /api/orders/{userId}

### 4. Test API Endpoints (Using Swagger)

#### Register Test
- [ ] POST /api/auth/register
- [ ] Try with: `{"name":"Test User","email":"test@test.com","password":"pass123"}`
- [ ] Response: `{"success":true,...}`

#### Login Test
- [ ] POST /api/auth/login
- [ ] Try with: `{"email":"test@test.com","password":"pass123"}`
- [ ] Response: `{"success":true,"userId":1,...}`

#### Products Test
- [ ] GET /api/products
- [ ] Response: List of products as JSON array
- [ ] Verify sample products are returned

#### Order Test
- [ ] POST /api/orders
- [ ] Try with: `{"userId":1,"items":[{"productId":1,"quantity":1}]}`
- [ ] Response: `{"success":true,"orderId":1,...}`
- [ ] Verify stock decreased

---

## ✅ Frontend Verification

### 1. Install Dependencies
```bash
cd frontend
npm install
```
- [ ] No errors
- [ ] node_modules folder created
- [ ] package-lock.json generated

### 2. Run Frontend
```bash
npm start
```
- [ ] No compilation errors
- [ ] Browser opens automatically
- [ ] Navigation bar visible
- [ ] Application loaded at `http://localhost:4200`

### 3. Test Pages

#### Register Page (/register)
- [ ] Page loads
- [ ] Form fields visible: Name, Email, Password
- [ ] "Register" button clickable
- [ ] Navigation to login works

#### Login Page (/login)
- [ ] Page loads
- [ ] Form fields visible: Email, Password
- [ ] "Login" button clickable
- [ ] Forgot password link visible
- [ ] Register link works

#### Products Page (/products)
- [ ] Page loads after login
- [ ] Navbar with BiteHub logo visible
- [ ] Cart and Orders buttons visible
- [ ] Logout button visible
- [ ] Category filter dropdown visible
- [ ] Products displayed in cards:
  - [ ] Product name
  - [ ] Category badge
  - [ ] Brand name
  - [ ] Packaging info
  - [ ] Price value
  - [ ] Stock count
  - [ ] Quantity input
  - [ ] "Add to Cart" button

#### Cart Page (/cart)
- [ ] Page loads when clicking Cart button
- [ ] Cart items displayed in table:
  - [ ] Product name
  - [ ] Price
  - [ ] Quantity
  - [ ] Total
  - [ ] Remove button
- [ ] Summary card visible:
  - [ ] Subtotal
  - [ ] Delivery charge
  - [ ] Total Amount
- [ ] "Place Order" button functional
- [ ] "Continue Shopping" button works

#### Orders Page (/orders)
- [ ] Page loads when clicking Orders button
- [ ] Order cards displayed with:
  - [ ] Order ID
  - [ ] Order date
  - [ ] Order total
  - [ ] Items table
  - [ ] Product names in items
  - [ ] Quantities
  - [ ] Prices
  - [ ] Subtotals

---

## ✅ Functionality Testing

### 1. Registration Flow
- [ ] Enter valid name, email, password
- [ ] Click Register
- [ ] Registration succeeds
- [ ] Redirected to Login page
- [ ] Can now login with new credentials

### 2. Login Flow
- [ ] Enter registered email and password
- [ ] Click Login
- [ ] Login succeeds
- [ ] Redirected to Products page
- [ ] User ID stored in localStorage

### 3. Product Browsing
- [ ] All products displayed
- [ ] Filter by Pizza category works
- [ ] Filter by Drink category works
- [ ] Filter by Bread category works
- [ ] Filter by All shows all products
- [ ] Stock numbers are accurate

### 4. Add to Cart
- [ ] Select quantity from input
- [ ] Click "Add to Cart"
- [ ] Alert shows item added
- [ ] Item persists (check localStorage)
- [ ] Can add multiple items
- [ ] Can add same item multiple times (quantities add)

### 5. Cart Page
- [ ] All added items visible
- [ ] Prices match products
- [ ] Quantities are correct
- [ ] Total amount calculated correctly
- [ ] Quantity can be updated
- [ ] Remove button deletes item
- [ ] Cart empties after order

### 6. Place Order
- [ ] Click "Place Order" with items in cart
- [ ] Success message appears
- [ ] Redirected to Orders page
- [ ] Order appears in history
- [ ] Order ID and total visible
- [ ] Order items displayed
- [ ] Cart cleared

### 7. Inventory Update
- [ ] Check product stock before order
- [ ] Place order with 2 items
- [ ] Check stock after order
- [ ] Stock decreased by order quantity

### 8. Order History
- [ ] Orders page shows all placed orders
- [ ] Each order displays:
  - [ ] Order number
  - [ ] Order date/time
  - [ ] Total amount
  - [ ] All items with quantities
  - [ ] Individual item prices

---

## ✅ Database Verification

### 1. Users Table
```sql
SELECT * FROM Users;
```
- [ ] Registered users appear
- [ ] Passwords are hashed
- [ ] Email is unique

### 2. Products Table
```sql
SELECT * FROM Products;
```
- [ ] All 3 sample products present
- [ ] Stock counts accurate
- [ ] Prices correct

### 3. Orders Table
```sql
SELECT * FROM Orders;
```
- [ ] Orders from placed orders appear
- [ ] UserId links to correct user
- [ ] TotalAmount calculated correctly
- [ ] CreatedAt has timestamps

### 4. OrderItems Table
```sql
SELECT * FROM OrderItems;
```
- [ ] Order items created for each order
- [ ] ProductId matches products
- [ ] Quantity matches placed quantity
- [ ] Price matches product price at time of order

### 5. Stock Update
```sql
SELECT Name, Stock FROM Products;
```
- [ ] Stock decreased after orders
- [ ] Original stock: Pizza=10, Pepsi=20, Bread=15
- [ ] Stock decremented by order quantity

---

## ✅ Error Handling

### 1. Validation Errors
- [ ] Empty fields show validation error
- [ ] Invalid email format rejected
- [ ] Duplicate email shows error
- [ ] Wrong password shows error

### 2. Business Logic Errors
- [ ] Order with insufficient stock shows error
- [ ] Cannot place order without login
- [ ] Cannot add too many items to cart

### 3. Network Errors
- [ ] Backend offline → Frontend shows error
- [ ] Frontend down → Proper error page
- [ ] Connection timeout → Handled gracefully

---

## ✅ UI/UX Testing

### 1. Responsiveness
- [ ] Desktop view (1920x1080)
- [ ] Tablet view (768x1024)
- [ ] Mobile view (375x667)
- [ ] All layouts work properly

### 2. Navigation
- [ ] All buttons clickable
- [ ] Links work correctly
- [ ] Back buttons functional
- [ ] Logout clears session

### 3. Styling
- [ ] Consistent color scheme
- [ ] Gradient backgrounds display
- [ ] Buttons have hover effects
- [ ] Forms are properly aligned
- [ ] Cards are well-spaced

### 4. States
- [ ] Loading states visible
- [ ] Disabled buttons during submission
- [ ] Error messages in red
- [ ] Success messages clear
- [ ] Empty cart shows notification

---

## ✅ Performance

- [ ] Frontend loads in < 3 seconds
- [ ] Backend API responds in < 1 second
- [ ] Database queries fast
- [ ] No memory leaks
- [ ] Smooth navigation between pages

---

## ✅ Security

- [ ] Passwords hashed (not visible in DB)
- [ ] JWT tokens used (if enabled)
- [ ] CORS working (only localhost:4200 allowed)
- [ ] No sensitive data in localStorage unencrypted
- [ ] SQL injection prevented

---

## 🔧 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Check MySQL running, port 5000 free |
| Frontend won't start | Run npm install, check port 4200 |
| No products showing | Verify sample data inserted in DB |
| Stock not updating | Check OrderService update logic |
| Cart empty after reload | Verify localStorage implementation |
| CORS error | Check backend CORS settings |
| 404 errors | Verify backend API running |

---

## ✅ Final Checklist

- [ ] Backend running without errors
- [ ] Frontend running without errors
- [ ] Complete registration → login → browse → cart → order flow works
- [ ] Database populated with test data
- [ ] All 5 pages load correctly
- [ ] All API endpoints functional
- [ ] Stock updates working
- [ ] Order history displays correctly
- [ ] Error handling in place
- [ ] UI looks professional and responsive

---

## 🎉 Status

Once all items are checked:

✅ **APPLICATION READY FOR USE**

You can now:
- Share with team members
- Deploy to production
- Use as reference for other projects
- Add additional features

---

**Date Verified:** _______________
**Verified By:** _______________
**Notes:** _______________________________________________
