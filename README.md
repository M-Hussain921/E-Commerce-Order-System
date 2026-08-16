# E-Commerce Order System

A backend REST API for an e-commerce order management system, built with **Node.js**, **Express**, and **MongoDB (Mongoose)**. It handles user accounts, JWT-based authentication, product catalog management, and order creation/tracking.

## Features

- **Authentication** — Register/login with hashed passwords (bcrypt) and JWT tokens
- **User management** — Create, list, and update user accounts
- **Product catalog** — Full CRUD, price filtering, category search, pagination, and product count
- **Orders** — Create orders and fetch order history, linked to users and products
- **Protected routes** — JWT auth middleware guards product and order endpoints

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens (jsonwebtoken) + bcrypt |
| Config | dotenv |
| Dev tooling | nodemon |

## Project Structure

```
E-Commerce-Order-System/
├── controller/
│   ├── authController.js       # register, login
│   ├── userController.js       # user CRUD
│   ├── productController.js    # product CRUD, filter, search, pagination
│   └── orderController.js      # order creation & retrieval
├── middleware/
│   └── authMiddleware.js       # JWT verification
├── models/
│   ├── userModels.js
│   ├── productModels.js
│   └── orderModels.js
├── router/
│   ├── authRouter.js
│   ├── userRouter.js
│   ├── productRouter.js
│   └── orderRouter.js
├── server.js                   # app entry point
└── package.json
```

## Getting Started

### Prerequisites

- Node.js installed
- A MongoDB connection URI (local or MongoDB Atlas)

### Installation

```bash
git clone https://github.com/M-Hussain921/E-Commerce-Order-System.git
cd E-Commerce-Order-System
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### Run the Server

```bash
npm run dev
```

The API will start at `http://localhost:<PORT>`.

> Note: add a `"dev": "nodemon server.js"` script to `package.json` if it isn't already there, or run `node server.js` directly.

## API Endpoints

### Auth — `/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive a JWT token |

### Users — `/api/user`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/user/all-user` | Get all users |
| POST | `/api/user/user/create-user` | Create a user |
| PATCH | `/api/user/user/update-user/:id` | Update a user by ID |

### Products — `/api/product` *(requires auth)*

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/product/allProduct` | Get all products |
| GET | `/api/product/:id` | Get a product by ID |
| POST | `/api/product/create-Product` | Create a new product |
| PUT | `/api/product/update-product/:id` | Update a product |
| DELETE | `/api/product/delete-product/:id` | Delete a product |
| GET | `/api/product/product-filter` | Filter products by price |
| GET | `/api/product/product-search` | Search products by category |
| GET | `/api/product/product-page` | Paginated product listing |
| GET | `/api/product/product-count` | Get total product count |

### Orders — `/api` *(requires auth)*

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/getorder` | Get all orders |
| GET | `/api/order/:id` | Get an order by ID |
| POST | `/api/create-order` | Create a new order |

**Auth header for protected routes:**
```
Authorization: Bearer <your_jwt_token>
```

## Data Models

**User** — `fullName`, `email`, `phoneNumber`, `password` (hashed), `address`, `accountStatus`

**Product** — `productName`, `category`, `brand`, `price`, `discount`, `stockQuantity`, `Rating`, `Available`

**Order** — `user` (ref), `productList` (`productId`, `quantity`, `price`), `totalAmount`, `paymentMethod` (`Cash` | `UPI` | `Card`), `orderStatus` (`Pending` | `Confirmed` | `Shipped` | `Delivered` | `Cancelled`), `deliveryAddress`, `orderDate`, `deliveryDate`

## License

ISC

## Author

[M-Hussain921](https://github.com/M-Hussain921)
