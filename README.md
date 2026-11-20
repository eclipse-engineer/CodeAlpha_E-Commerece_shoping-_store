# ShopEasy - Simple E-commerce Store

A basic e-commerce website built for my CodeAlpha internship (Task: Simple E-commerce Store).

## Features
- Product listing with search
- Product details page
- Shopping cart (saved in localStorage)
- User registration and login (JWT + bcrypt)
- Order placing and order history
- MongoDB database for users, products and orders

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## How to run locally

1. Clone the repository
   ```
   git clone https://github.com/eclipse-engineer/codealpha-ecommerce-store.git
   cd codealpha-ecommerce-store
   ```
2. Install packages
   ```
   npm install
   ```
3. Create a `.env` file in the root folder
   ```
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=any_random_secret
   ```
4. Add sample products
   ```
   npm run seed
   ```
5. Start the server
   ```
   npm run dev
   ```
6. Open http://localhost:3000

## API Routes
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/products | Get all products (`?search=`) |
| GET | /api/products/:id | Get single product |
| POST | /api/orders | Place order (login required) |
| GET | /api/orders | My orders (login required) |

## Folder Structure
```
models/       mongoose schemas (User, Product, Order)
routes/       express routes
middleware/   JWT auth check
public/       frontend (html, css, js)
seed.js       adds sample products
server.js     app entry point
```

## What I learned
- Building REST APIs with Express.js
- Password hashing and JWT authentication
- Connecting Node.js with MongoDB using Mongoose
- Connecting frontend and backend using fetch()

## Author
Vivek Kumar Yadav