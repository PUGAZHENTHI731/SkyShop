# E-Commerce Application

A full-stack e-commerce application built with React (frontend) and Express.js (backend).

## Project Structure

```
E-Commerce/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context providers
│   │   ├── api/           # API client configuration
│   │   └── index.css      # Global styles with responsive design
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # Express.js backend API
│   ├── routes/            # API route handlers
│   │   ├── products.js    # Product CRUD operations
│   │   ├── auth.js        # Authentication routes
│   │   ├── cart.js        # Shopping cart operations
│   │   ├── ads.js         # Advertisement management
│   │   ├── stats.js       # Admin statistics
│   │   └── support.js     # Support messages
│   ├── config/
│   │   └── db.js          # Database configuration
│   ├── middleware/
│   │   └── upload.js      # File upload middleware
│   ├── uploads/           # Uploaded images
│   ├── server.js          # Main server file
│   ├── database.sql       # Database schema
│   └── package.json
│
└── README.md
```

## Features

### Frontend
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Product browsing and search
- ✅ Shopping cart management
- ✅ User authentication (signup/login)
- ✅ Admin dashboard for product management
- ✅ Advertisement management
- ✅ Product quick view modal

### Backend
- ✅ RESTful API with Express.js
- ✅ Modular router structure
- ✅ MySQL database integration
- ✅ File upload support (images)
- ✅ CORS enabled
- ✅ Error handling middleware

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL database
- npm or yarn

### Database Setup

1. Create a MySQL database named `ecommerce_db`
2. Import the database schema:
```bash
cd backend
mysql -u root -p ecommerce_db < database.sql
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure database connection in `config/db.js` (optional - defaults to localhost)

4. Start the server:
```bash
# Production mode
npm start

# Development mode with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (default Vite port)

## API Endpoints

### Products
- `GET /` - Get all products
- `GET /product/:id` - Get single product
- `POST /add-product` - Add new product (admin)
- `PUT /update-product/:id` - Update product (admin)
- `DELETE /delete-product/:id` - Delete product (admin)

### Authentication
- `POST /signup` - User registration
- `POST /login` - User login
- `PUT /profile/edit/:id` - Update user profile

### Cart
- `GET /cart/:userId` - Get user's cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/update/:id` - Update cart item quantity
- `DELETE /cart/remove/:id` - Remove item from cart
- `DELETE /cart/clear/:userId` - Clear entire cart

### Ads
- `GET /ads` - Get all ads
- `POST /ads` - Create new ad (admin)
- `DELETE /ads/:id` - Delete ad (admin)

### Admin
- `GET /stats` - Get dashboard statistics

### Support
- `POST /comment/:id` - Submit support message

## Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

Features:
- Touch-friendly button sizes (min 44px)
- Flexible grid layouts
- Mobile-optimized navigation
- Responsive images
- Adaptive typography

## Environment Variables

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000
```

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce_db
PORT=5000
NODE_ENV=development
```

## Technologies Used

### Frontend
- React 19
- React Router DOM
- Axios
- Vite
- Lucide React (icons)

### Backend
- Express.js
- MySQL
- Multer (file uploads)
- CORS

## Development

### Running Both Servers

You can run both frontend and backend simultaneously:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

### Backend
The backend runs directly with Node.js:
```bash
cd backend
npm start
```

## License

ISC

## Author

Your Name
