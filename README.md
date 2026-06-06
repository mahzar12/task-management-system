# Task Management System - Full Stack Application

A modern, fully-featured authentication-based task management system built with HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

## Features

### 🔐 Authentication System
- User Registration (Sign Up)
- User Login with Email/Username
- Logout Functionality
- Forgot Password with Email Reset
- Password Reset via Token
- Email Validation
- Password Strength Checker
- Remember Me Option
- JWT Authentication

### 📊 User Dashboard
- Welcome message with user name
- Display profile information
- Last login tracking
- Dashboard statistics (Total, Completed, Pending tasks)
- Completion percentage

### 👤 Profile Management
- Update name and email
- Change password
- View profile information
- Account settings page

### ✓ Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed/pending
- Filter tasks (All, Pending, Completed)
- Search tasks by title/description
- Task priority levels (Low, Medium, High)
- Due date assignment
- Pagination support

### 🎨 Modern UI/UX
- Responsive design for mobile, tablet, and desktop
- Dark/Light mode toggle with persistence
- Smooth animations and transitions
- Glassmorphism design elements
- Professional color palette
- Toast notifications
- Loading spinners
- Form validation with error messages

### 🔒 Security Features
- JWT (JSON Web Tokens) Authentication
- Protected routes with middleware
- Input validation
- Password hashing with bcrypt
- SQL Injection prevention with parameterized queries
- Secure session management
- Token expiration (7 days)

## Project Structure

```
task-management-system/
├── public/
│   ├── index.html                 # Login & Register page
│   ├── dashboard.html             # Main dashboard
│   ├── css/
│   │   └── style.css              # All styling
│   └── js/
│       ├── auth.js                # Authentication logic
│       └── tasks.js               # Dashboard & task logic
├── config/
│   └── db.js                      # Database connection
├── middleware/
│   └── auth.js                    # JWT verification middleware
├── controllers/
│   ├── authController.js          # Auth logic
│   └── taskController.js          # Task logic
├── routes/
│   ├── auth.js                    # Auth routes
│   └── tasks.js                   # Task routes
├── server.js                      # Main server file
├── package.json                   # Dependencies
├── .env.example                   # Environment variables example
└── database.sql                   # Database schema
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Step 1: Clone/Download Project
```bash
cd task-management-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Database Setup
1. Open MySQL and create database:
```sql
CREATE DATABASE task_management_db;
USE task_management_db;
```

2. Import the schema:
```bash
mysql -u root -p task_management_db < database.sql
```

Or copy and paste the contents of `database.sql` in MySQL Workbench/CLI.

### Step 4: Environment Configuration
1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=task_management_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
FRONTEND_URL=http://localhost:3000
```

### Step 5: Start the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will run on: `http://localhost:5000`

### Step 6: Open in Browser
1. Open your browser and go to: `http://localhost:3000` (or open `public/index.html` directly)
2. The frontend is served from the `public` folder

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (Protected)
- `PUT /profile` - Update user profile (Protected)
- `PUT /change-password` - Change password (Protected)
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password with token

### Task Routes (`/api/tasks`) - All Protected
- `GET /` - Get all tasks with pagination
- `POST /` - Create new task
- `GET /:id` - Get specific task
- `PUT /:id` - Update task
- `DELETE /:id` - Delete task
- `PATCH /:id/toggle-status` - Toggle task status
- `GET /statistics` - Get task statistics

## Database Schema

### Users Table
- `id` - Primary key
- `name` - User name
- `email` - Email address (unique)
- `password` - Hashed password
- `profile_picture` - Profile image URL
- `created_at` - Account creation timestamp
- `updated_at` - Last update timestamp
- `last_login` - Last login timestamp
- `reset_token` - Password reset token

### Tasks Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `title` - Task title
- `description` - Task description
- `priority` - Priority level (low, medium, high)
- `status` - Status (pending, completed)
- `due_date` - Due date
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## Usage Examples

### Register New User
```javascript
POST /api/auth/register
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "confirmPassword": "SecurePass123!"
}
```

### Login
```javascript
POST /api/auth/login
Content-Type: application/json

{
    "email": "john@example.com",
    "password": "SecurePass123!"
}

// Response
{
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
    }
}
```

### Create Task (Protected)
```javascript
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
    "title": "Complete project",
    "description": "Finish the task management system",
    "priority": "high",
    "dueDate": "2024-12-31"
}
```

### Get Tasks with Filter
```javascript
GET /api/tasks?status=pending&search=project&page=1&limit=10
Authorization: Bearer {token}
```

## Features Breakdown

### Login/Register Page
- Form validation with real-time feedback
- Password strength indicator
- Show/Hide password toggle
- Remember me functionality
- Forgot password link
- Social login buttons (UI ready)
- Dark/Light mode toggle
- Responsive design

### Dashboard
- Welcome section with user greeting
- Statistics cards showing:
  - Total tasks
  - Completed tasks
  - Pending tasks
  - Completion percentage
- Recent tasks list
- Quick action buttons
- Search functionality
- Sidebar navigation

### Tasks Page
- Filter by status (All, Pending, Completed)
- Search tasks
- View tasks in card grid
- Priority levels with color coding
- Due date display
- Mark complete/incomplete
- Edit task
- Delete task
- Pagination

### Profile Page
- Edit name and email
- View profile information
- Change password with validation
- Account settings

## Security Considerations

1. **Password Security**
   - Passwords hashed with bcrypt (salt rounds: 10)
   - Minimum 6 characters required
   - Password strength validation

2. **Authentication**
   - JWT tokens with 7-day expiration
   - Token verification on protected routes
   - Automatic logout on token expiration

3. **Database Security**
   - Parameterized queries to prevent SQL injection
   - Input validation on all endpoints
   - User can only access their own data

4. **Error Handling**
   - Generic error messages (no information leakage)
   - Proper HTTP status codes
   - Detailed server-side logging

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `.env` file
- Ensure database exists

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using port 5000

### Token Expired
- Refresh the page
- Login again
- Token validity is 7 days

### CORS Error
- Ensure CORS is enabled in server.js
- Check frontend URL in `.env`

## Future Enhancements

- Email notifications for task reminders
- Social login integration (Google, GitHub, Facebook)
- Task categories/labels
- Team collaboration features
- Task dependencies
- Recurring tasks
- Task attachments
- Activity logging
- Advanced analytics
- Mobile app integration

## Technologies Used

### Frontend
- HTML5
- CSS3 (with CSS Grid & Flexbox)
- Vanilla JavaScript (ES6+)
- Fetch API

### Backend
- Node.js
- Express.js
- MySQL2 (Promise-based)
- JWT (JSON Web Tokens)
- bcryptjs (Password hashing)
- Nodemailer (Email sending)

### Database
- MySQL 5.7+

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please check:
1. Console logs for errors
2. Browser's Network tab for API responses
3. MySQL logs for database errors
4. Server console for backend errors

## Author

Created as a modern full-stack task management system with comprehensive authentication and security features.

---

**Happy Task Managing! 🚀**
