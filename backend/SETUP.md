## Backend Setup Instructions

### Prerequisites
- .NET 6 SDK or higher
- MySQL Server
- Visual Studio or VS Code

### Setup Steps

1. **Database Setup**
   - Create database named `retail_db`
   - Run the SQL queries from `database/schema.sql`

2. **Install Dependencies**
   ```
   cd backend
   dotnet restore
   ```

3. **Update Database Connection**
   - Edit `appsettings.json`
   - Update connection string if needed:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost;Database=retail_db;User=root;Password=YOUR_PASSWORD;TreatTinyAsBoolean=false;"
   }
   ```

4. **Run the Application**
   ```
   dotnet run
   ```

5. **API will be available at**
   - http://localhost:5000 (HTTP)
   - https://localhost:5001 (HTTPS)
   - Swagger UI: https://localhost:5001/swagger

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID

#### Orders
- `POST /api/orders` - Place new order
- `GET /api/orders/{userId}` - Get user orders
