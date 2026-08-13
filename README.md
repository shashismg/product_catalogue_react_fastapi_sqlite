# Product Catalogue Web App

A simple full-stack web application for managing product inventory with a React frontend, FastAPI backend, and SQLite database. Prices are displayed in Indian Rupees (₹).

## 📸 Screenshot

![Product Catalogue app screenshot](docs/screenshot.png)

## 📁 Project Structure

```
product_catalogue_react_fastapi_mysql/
├── backend_fast_api/
│   ├── main.py                 # FastAPI app with API endpoints
│   ├── models.py                # SQLAlchemy Product model
│   ├── schemas.py                # Pydantic request/response schemas
│   ├── database.py               # SQLite engine/session setup
│   ├── requirements.txt          # Backend dependencies
│   ├── products.db               # SQLite database (auto-created)
│   ├── venv/                     # Python virtual environment
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── App.css            # App styles
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite configuration
│   ├── package.json           # Frontend dependencies
│   └── .gitignore
└── README.md
```

## ✨ Features

### Frontend (React + Vite)
- ✅ View all products in a beautiful card layout
- ✅ Add new products with form validation
- ✅ Delete products with confirmation
- ✅ Display product statistics (total count, inventory value, average price) in ₹
- ✅ Responsive design for mobile and desktop
- ✅ Real-time product list updates

### Backend (FastAPI + SQLite)
- ✅ RESTful API with full CRUD operations
- ✅ SQLite database with automatic schema creation via SQLAlchemy
- ✅ Sample data seeding on first run
- ✅ CORS enabled for frontend communication
- ✅ Request validation via Pydantic schemas
- ✅ Auto-generated interactive API docs (Swagger UI)

### Database (SQLite)
- ✅ Products table with fields: id, name, description, price, quantity, category
- ✅ Automatic timestamps for created_at
- ✅ Lightweight and file-based (no server installation needed)

## 🚀 Getting Started

### Prerequisites
- Python 3.10+ and pip
- Node.js (v18 or higher) and npm

### Installation & Setup

#### 1. Setup Backend

```bash
cd backend_fast_api
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 5001
```

The backend will start on `http://localhost:5001` and automatically:
- Create the SQLite database
- Initialize the products table
- Seed sample products

Interactive API docs are available at `http://localhost:5001/docs`.

#### 2. Setup Frontend (in a new terminal)

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📚 API Endpoints

All endpoints are prefixed with `/api`

### Products

- **GET** `/products` - Get all products
  ```bash
  curl http://localhost:5001/api/products
  ```

- **GET** `/products/:id` - Get product by ID
  ```bash
  curl http://localhost:5001/api/products/1
  ```

- **POST** `/products` - Create new product
  ```bash
  curl -X POST http://localhost:5001/api/products \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Headphones",
      "description": "Wireless headphones",
      "price": 1499.00,
      "quantity": 10,
      "category": "Accessories"
    }'
  ```

- **PUT** `/products/:id` - Update product
  ```bash
  curl -X PUT http://localhost:5001/api/products/1 \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Updated Name",
      "description": "Updated description",
      "price": 1999.00,
      "quantity": 5,
      "category": "Electronics"
    }'
  ```

- **DELETE** `/products/:id` - Delete product
  ```bash
  curl -X DELETE http://localhost:5001/api/products/1
  ```

- **GET** `/health` - Health check
  ```bash
  curl http://localhost:5001/api/health
  ```

## 🔧 Configuration

### Backend Configuration
- Default port: `5001` (change with `--port` flag on uvicorn)
- Database: `products.db` (created in `backend_fast_api` directory)

### Frontend Configuration
- Default port: `5173`
- API base URL configured in `frontend/src/App.jsx` (`API_BASE_URL`)

## 🛠️ Development

### Backend Development Mode
```bash
cd backend_fast_api
source venv/bin/activate
uvicorn main:app --reload --port 5001
# --reload enables auto-restart on file changes
```

### Frontend Development Mode
```bash
cd frontend
npm run dev
# Vite hot module replacement (HMR) enabled
```

### Build for Production

Backend:
```bash
cd backend_fast_api
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 5001
```

Frontend:
```bash
cd frontend
npm run build
npm run preview
```

## 📦 Dependencies

### Backend
- **fastapi**: Web framework for Python
- **uvicorn**: ASGI server
- **sqlalchemy**: ORM and SQLite database access
- **pydantic**: Data validation and schemas

### Frontend
- **react**: UI library
- **react-dom**: React DOM rendering
- **axios**: HTTP client for API calls
- **vite**: Build tool and dev server

## 🔎 Inspecting the Database

```bash
cd backend_fast_api
sqlite3 products.db "SELECT * FROM products;" -header -column
```

Or interactively: `sqlite3 products.db`, then `.tables`, `.schema products`, `SELECT * FROM products;`.

## 🐛 Troubleshooting

### Backend not starting
- Make sure port 5001 is available
- Check Python version: `python3 --version`
- Try recreating the venv: `rm -rf venv && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt`

### Frontend can't connect to backend
- Verify backend is running on `http://localhost:5001`
- Check CORS settings in `main.py`
- Check browser console for errors (F12)

### Database errors
- Delete `products.db` and restart backend to reinitialize
- Check file permissions in the `backend_fast_api` directory

## 📖 Next Steps

You can enhance this application by:
1. Adding user authentication
2. Implementing product search and filtering
3. Adding product image uploads
4. Creating an admin dashboard
5. Adding product reviews and ratings
6. Implementing pagination for large product lists
7. Adding order management features
8. Migrating to MySQL for production use
9. Deploying to cloud services

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions, refer to the console logs in both frontend and backend terminals for debugging information.
