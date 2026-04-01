# Quick Start - BiteHub Retail Ordering System

## Prerequisites Checklist
- [ ] .NET 6 SDK installed
- [ ] Node.js v16+ installed
- [ ] MySQL Server running
- [ ] MySQL database 'retail_db' created with tables

## Start Backend (Terminal 1)

```bash
cd e:\HCL_biteHub\backend
dotnet restore
dotnet run
```

✅ Wait for: "Now listening on: http://localhost:5000"

## Start Frontend (Terminal 2)

```bash
cd e:\HCL_biteHub\frontend
npm install  # Only first time
npm start
```

✅ Wait for: Application opens at http://localhost:4200

## Test the Application

1. **Register** → Go to register page, create account
2. **Login** → Enter credentials
3. **Browse** → See products listed
4. **Add to Cart** → Select items and quantities
5. **Place Order** → Review and checkout
6. **View Orders** → Check order history

## API Documentation

Access Swagger UI: `https://localhost:5001/swagger`

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify credentials in appsettings.json
- Port 5000 not in use

### Frontend won't start
- Run: `npm install`
- Port 4200 not in use
- Backend API accessible at localhost:5000

### Database issues
- Check MySQL service is running
- Verify database 'retail_db' exists
- Run database scripts

## Key Ports

- Backend API: `http://localhost:5000`
- Frontend App: `http://localhost:4200`
- Swagger UI: `https://localhost:5001/swagger`
- MySQL: `localhost:3306`

## File Locations

- Backend Code: `e:\HCL_biteHub\backend\`
- Frontend Code: `e:\HCL_biteHub\frontend\`
- Database Scripts: `e:\HCL_biteHub\database\`
- Documentation: `e:\HCL_biteHub\SETUP_GUIDE.md`
