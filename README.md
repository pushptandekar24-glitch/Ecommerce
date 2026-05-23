# Aura Shop - Modern Full-Stack E-Commerce Application

Aura Shop is a premium, full-stack E-Commerce application built using a modern architecture, clean folder organization, and responsive glassmorphic design paradigms. 

## Tech Stack

### Frontend
- **React.js** & **TypeScript** (powered by Vite)
- **Tailwind CSS v4** (integrated directly into the compilation pipeline)
- **Lucide React** (icons library)
- **Axios** (API query client with JWT request interceptors)
- **React Router v6** (routing and navigation guards)

### Backend
- **Java 17** & **Spring Boot 3.2**
- **Spring Security** & **Spring Data JPA**
- **JWT (JSON Web Token)** security authentication
- **Lombok** (boilerplate reduction annotations)
- **Hibernate** (JPA ORM mapping)

### Database
- **MySQL**

---

## Features

1. **Responsive Glassmorphism UI**: Beautifully blended gradients, dark/light theme switching, and smooth custom animations.
2. **JWT Credentials Management**: Secure user registration and login. Passwords encrypted using BCrypt. Secure local session storage.
3. **Role-Based Access Control**:
   - **Customer (USER)**: Browse products, search and filter, manage a persistent shopping cart (synced with the backend database), check out, and review order histories.
   - **Store Manager (ADMIN)**: Complete stats analytics (total revenue, product catalog sizes, stock levels), CRUD modal controls (add, update, delete products), and live customer order logs with status modification dropdowns.
4. **Interactive Filters & Sorting**: Search key matching, dynamic category loading, and sorting (price low-high, high-low, top ratings).
5. **Database Auto-Seeding**: The application seeds two demo accounts (Admin/Customer) and high-quality default items with Unsplash images automatically on first boot.

---

## Folder Structure

```
Ecommerce/
├── README.md
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/com/ecommerce/
│           │   ├── EcommerceApplication.java
│           │   ├── config/             # SecurityConfig, JwtAuthenticationFilter, JwtTokenProvider, DatabaseSeeder
│           │   ├── controller/         # AuthController, ProductController, CartController, OrderController
│           │   ├── dto/                # AuthRequest, AuthResponse, RegisterRequest, ProductDto, CartItemDto, OrderRequest, OrderDto
│           │   ├── model/              # User, Role, Product, CartItem, Order, OrderItem, OrderStatus
│           │   ├── repository/         # UserRepository, ProductRepository, CartItemRepository, OrderRepository
│           │   └── service/            # UserService, ProductService, CartService, OrderService, CustomUserDetailsService
│           └── resources/
│               └── application.properties # Database endpoints & JWT configurations
└── frontend/
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx                     # Global routes mapping
        ├── main.tsx                    # React application mounter
        ├── index.css                   # Custom stylesheets & Tailwind imports
        ├── components/                 # Shared UI elements (Navbar, Footer, ProductCard, Navigation Guards)
        ├── context/                    # State Providers (ThemeContext, ToastContext, AuthContext, CartContext)
        ├── pages/                      # Page Views (Home, Shop, ProductDetail, Cart, Checkout, Auth screens, Dashboard)
        ├── services/                   # API clients (Axios configurations)
        └── types/                      # TypeScript schemas
```

---

## Installation & Setup

### 1. Prerequisites
- **Java Development Kit (JDK) 17** or higher
- **Node.js** (v18 or higher) & **npm**
- **MySQL Server** running locally

### 2. Database Setup
1. Log into your MySQL console:
   ```sql
   mysql -u root -p
   ```
2. Create the database schema:
   ```sql
   CREATE DATABASE ecommerce_db;
   ```
   *(Note: The Spring Boot app has `createDatabaseIfNotExist=true` configured, so it will attempt to generate it on startup if not present.)*

### 3. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Inspect `src/main/resources/application.properties` and verify your MySQL connection configurations:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=admin  # Modify this to match your local MySQL password
   ```
3. Run the Spring Boot server:
   ```bash
   mvn spring-boot:run
   ```
   The backend server will run on `http://localhost:8080`.

### 4. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd ../frontend
   ```
2. Install the node package dependencies:
   ```bash
   npm install
   ```
3. Spin up the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend application will spin up at `http://localhost:5173`.

---

## Mock Login Accounts

For ease of testing, the backend database seeder populates the system with these credentials:

* **Customer Account**:
  - Email: `user@ecommerce.com`
  - Password: `password`
* **Admin Account**:
  - Email: `admin@ecommerce.com`
  - Password: `password`

---

## REST Endpoints Mapping

### Authentication
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Verify credentials & issue JWT token

### Product Catalog
- `GET /api/products` - Browse catalog (supports optional query filters: `category`, `search`, `sortBy`)
- `GET /api/products/categories` - Fetch active categories
- `GET /api/products/{id}` - Single item details
- `POST /api/products` - Add product (Admin only)
- `PUT /api/products/{id}` - Edit product details (Admin only)
- `DELETE /api/products/{id}` - Delete item (Admin only)

### Cart Operations
- `GET /api/cart` - View user's persistent cart (Authenticated user)
- `POST /api/cart/add` - Add/update item quantity (`?productId=X&quantity=Y`)
- `PUT /api/cart/{id}` - Modify line item quantity (`?quantity=Y`)
- `DELETE /api/cart/{id}` - Remove product from cart
- `DELETE /api/cart/clear` - Wipe cart

### Order Transactions
- `POST /api/orders` - Place order from cart items (requires `shippingAddress` payload)
- `GET /api/orders` - Load purchases (returns user-specific orders for USER role, and all orders for ADMIN role)
- `PUT /api/orders/{id}/status` - Modify status (`?status=SHIPPED` - Admin only)
