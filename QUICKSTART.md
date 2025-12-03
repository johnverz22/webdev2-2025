# 🚀 Quick Start Guide

## What Was Added

### Backend Changes
1. ✅ **Owner Entity** - New entity with relationship to Cars
2. ✅ **Owner CRUD API** - Full REST API for owners (`/api/owners`)
3. ✅ **Car-Owner Relationship** - Many-to-One relationship
4. ✅ **Proper JSON Responses** - All endpoints return ResponseEntity with proper status codes
5. ✅ **CORS Configuration** - Updated to allow frontend requests from Vite (port 5173)

### Frontend Changes
1. ✅ **Login System** - Complete authentication using Fetch API only
2. ✅ **Auth Service** - Login, register, logout functions
3. ✅ **API Service** - Helper functions for authenticated requests
4. ✅ **Auth Context** - Global authentication state
5. ✅ **Protected Routes** - Route guards for authenticated pages
6. ✅ **Login Page** - Beautiful UI with login/register
7. ✅ **Logout Button** - Added to header
8. ✅ **Example Page** - Cars CRUD example with authentication

## 📁 New Files Created

### Backend
```
backend/src/main/java/com/johnverz/webdev1_g1/
├── model/
│   └── Owner.java                    # NEW - Owner entity
├── dto/
│   └── OwnerDTO.java                 # NEW - Owner data transfer object
├── repository/
│   └── OwnerRepository.java          # NEW - Owner repository
├── service/
│   └── OwnerService.java             # NEW - Owner business logic
└── controller/api/
    └── OwnerController.java          # NEW - Owner REST API
```

### Frontend
```
frontend/
├── src/
│   ├── services/
│   │   ├── authService.js            # NEW - Authentication functions
│   │   └── apiService.js             # NEW - API helper functions
│   ├── context/
│   │   └── AuthContext.jsx           # NEW - Global auth state
│   ├── components/
│   │   └── ProtectedRoute.jsx        # NEW - Route protection
│   ├── pages/
│   │   ├── Login.jsx                 # NEW - Login/Register page
│   │   └── CarsExample.jsx           # NEW - CRUD example
│   └── App.jsx                       # MODIFIED - Added auth routing
├── AUTHENTICATION_GUIDE.md           # NEW - Complete guide
├── FETCH_API_CHEATSHEET.md           # NEW - Quick reference
├── COMPLETE_EXAMPLE.md               # NEW - Step-by-step example
└── README_AUTHENTICATION.md          # NEW - Overview
```

## 🎯 How to Test

### 1. Start Backend
```bash
cd backend
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### 2. Start Frontend
```bash
cd frontend
npm install  # First time only
npm run dev
```

Frontend will run on `http://localhost:5173`

### 3. Test Authentication

#### Register a New User
1. Go to `http://localhost:5173/login`
2. Click "Don't have an account? Sign up here"
3. Enter username: `testuser`
4. Enter password: `password123`
5. Click "Sign Up"
6. You should be redirected to the dashboard

#### Login
1. Go to `http://localhost:5173/login`
2. Enter your username and password
3. Click "Login"
4. You should be redirected to the dashboard

#### Test Protected Routes
1. Try accessing `http://localhost:5173/` without logging in
2. You should be redirected to login page
3. After logging in, you can access all pages

#### Test Logout
1. Click the "Logout" button in the header
2. You should be redirected to login page
3. Token should be removed from localStorage

### 4. Test API Endpoints

#### Using Browser (After Login)
Open browser console (F12) and try:

```javascript
// Get all cars
fetch('http://localhost:8080/api/cars', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
  .then(r => r.json())
  .then(data => console.log(data));

// Get all owners
fetch('http://localhost:8080/api/owners', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
  .then(r => r.json())
  .then(data => console.log(data));
```

#### Using the Example Page
1. Add a route to `CarsExample.jsx` in `App.jsx`:
   ```javascript
   <Route path="/cars" element={<CarsExample />} />
   ```
2. Navigate to `http://localhost:5173/cars`
3. Try creating, viewing, and deleting cars

## 📚 API Endpoints

### Authentication (Public)
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register new user
- `GET /api/auth/validate` - Validate token (requires auth)

### Cars (Requires Authentication)
- `GET /api/cars` - Get all cars
- `GET /api/cars/{id}` - Get car by ID
- `POST /api/cars` - Create new car
- `PUT /api/cars/{id}` - Update car
- `DELETE /api/cars/{id}` - Delete car

### Owners (Requires Authentication)
- `GET /api/owners` - Get all owners (includes their cars)
- `GET /api/owners/{id}` - Get owner by ID
- `POST /api/owners` - Create new owner
- `PUT /api/owners/{id}` - Update owner
- `DELETE /api/owners/{id}` - Delete owner

## 🔧 Configuration

### Backend Port
Default: `8080`

To change, edit `backend/src/main/resources/application.properties`:
```properties
server.port=8080
```

### Frontend Port
Default: `5173` (Vite default)

To change, edit `frontend/vite.config.js`:
```javascript
export default {
  server: {
    port: 5173
  }
}
```

### API Base URL
If you change backend port, update frontend:

Edit `frontend/src/services/authService.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api/auth';
```

Edit `frontend/src/services/apiService.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## 🎓 For Students

### Learning Path
1. **Read Documentation**
   - Start with `frontend/README_AUTHENTICATION.md`
   - Then read `frontend/AUTHENTICATION_GUIDE.md`
   - Use `frontend/FETCH_API_CHEATSHEET.md` as reference

2. **Understand the Code**
   - Look at `src/services/authService.js` - See how login works
   - Look at `src/pages/Login.jsx` - See how forms work
   - Look at `src/pages/CarsExample.jsx` - See CRUD operations

3. **Experiment**
   - Modify the login page styling
   - Add more fields to the car form
   - Create a new page for owners
   - Add search functionality

4. **Build Something**
   - Create your own entity (e.g., Products, Books)
   - Add CRUD operations
   - Connect it to the frontend

### Key Concepts
- **Fetch API** - Making HTTP requests
- **JWT Tokens** - Secure authentication
- **localStorage** - Browser storage
- **React Context** - Global state
- **Protected Routes** - Route guards
- **Async/Await** - Asynchronous programming

## 🐛 Troubleshooting

### "CORS error"
✅ **Fixed!** Backend now allows requests from `http://localhost:5173`

If you still see CORS errors:
1. Make sure backend is running
2. Check `SecurityConfig.java` has correct origins
3. Restart backend after changes

### "Login failed"
- Check if backend is running on port 8080
- Check browser console for errors
- Verify username/password are correct
- Check Network tab in DevTools

### "Unauthorized (401)"
- Token might be expired
- Try logging in again
- Check if token exists: `localStorage.getItem('token')`

### "Cannot access protected route"
- Make sure you're logged in
- Check if token is valid
- Try logging out and back in

## 📊 Database Schema

### User Table
```sql
CREATE TABLE user (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

### Owner Table
```sql
CREATE TABLE owner (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(255)
);
```

### Car Table
```sql
CREATE TABLE car (
  id INT PRIMARY KEY AUTO_INCREMENT,
  make VARCHAR(255) NOT NULL,
  model VARCHAR(255) NOT NULL,
  year INT NOT NULL,
  color VARCHAR(255),
  owner_id INT,
  FOREIGN KEY (owner_id) REFERENCES owner(id)
);
```

## 🎉 What's Next?

1. **Add More Features**
   - Search and filter
   - Pagination
   - Sorting
   - File uploads

2. **Improve UI**
   - Better error messages
   - Loading animations
   - Toast notifications
   - Dark mode

3. **Add Validation**
   - Form validation
   - Input sanitization
   - Error boundaries

4. **Deploy**
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify
   - Use environment variables

## 💡 Tips

- Use browser DevTools (F12) extensively
- Check Network tab to see API requests
- Use Console to debug
- Read error messages carefully
- Test one thing at a time
- Ask questions when stuck!

---

**Happy Coding! 🚀**

Everything is set up and ready to go. Just start the backend and frontend, and you're good to go!
