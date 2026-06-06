# 🚀 COMPLETE SETUP GUIDE - Task Management System

## Step 1️⃣: Install Node.js

### Windows:
1. Download from: https://nodejs.org/en/ (LTS version)
2. Run installer & follow defaults
3. Restart your computer
4. Open PowerShell and verify:
```bash
node --version
npm --version
```

### After Installing Node.js, Continue Below...

---

## Step 2️⃣: Navigate to Project & Install Dependencies

```bash
# Go to project folder
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"

# Install all npm packages
npm install
```

This will install:
- express (web framework)
- mysql2 (database driver)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- dotenv (configuration)
- cors (cross-origin support)
- body-parser (request parsing)
- nodemailer (email)
- nodemon (development)

---

## Step 3️⃣: Setup MySQL Database

### Option A: Using MySQL Command Line

```bash
# Connect to MySQL
mysql -u root -p

# Inside MySQL:
CREATE DATABASE task_management_db;
USE task_management_db;

# Paste all content from database.sql file
# Or use:
source C:/Users/hp/OneDrive/Desktop/java\ prog\ lang/task-management-system/database.sql;
```

### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Create new database: `task_management_db`
3. Open query tab
4. Paste all content from database.sql
5. Execute (Ctrl+Enter)

### Option C: Using Command Line (Automatic)
```bash
mysql -u root -p task_management_db < "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system\database.sql"
```

---

## Step 4️⃣: Configure Environment Variables

Create `.env` file in project root:

```bash
# Navigate to project folder
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"

# Create .env file (copy from .env.example)
```

Edit `.env` file with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_management_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_12345
JWT_EXPIRE=7d
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
FRONTEND_URL=http://localhost:3000
```

Replace `your_mysql_password` with your actual MySQL password.

---

## Step 5️⃣: Start the Server

```bash
# Navigate to project
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"

# Development mode (auto-restart on changes)
npm run dev

# Or production mode
npm start
```

Expected output:
```
Server running on http://localhost:5000
Health check: http://localhost:5000/api/health
✓ Database connected successfully
```

---

## Step 6️⃣: Open Application in Browser

```
http://localhost:5000/public/index.html
```

Or directly open:
```
C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system\public\index.html
```

---

## Test the Application

### Create Test Account:
1. Click "Sign Up" on login page
2. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Password: Test@123456
   - Confirm: Test@123456
3. Click "Create Account"
4. Login with same credentials

### Test Features:
- ✅ Login/Logout
- ✅ Create Task
- ✅ Edit Task
- ✅ Delete Task
- ✅ Mark Complete
- ✅ Dark/Light Mode
- ✅ Search Tasks
- ✅ View Statistics

---

## Verify Setup

Check if everything is working:

```bash
# Test server health
curl http://localhost:5000/api/health

# Check database connection
mysql -u root -p -e "USE task_management_db; SELECT COUNT(*) FROM users;"
```

---

## Troubleshooting

### Issue: "node is not recognized"
**Solution**: Install Node.js from nodejs.org and restart terminal

### Issue: "npm install fails"
**Solution**: 
```bash
npm cache clean --force
npm install
```

### Issue: "Database connection failed"
**Solution**:
- Verify MySQL is running
- Check credentials in .env
- Ensure database exists: `SHOW DATABASES;`

### Issue: "Port 5000 already in use"
**Solution**:
```bash
# Change PORT in .env or kill process on 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: "Module not found"
**Solution**:
```bash
rm node_modules
rm package-lock.json
npm install
```

---

## File Locations for Quick Reference

📁 Project: `C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system\`

📄 Configuration:
- `.env` - Environment variables (create this)
- `package.json` - Dependencies

🌐 Frontend:
- `public/index.html` - Login page
- `public/dashboard.html` - Main dashboard
- `public/css/style.css` - Styling
- `public/js/auth.js` - Auth logic
- `public/js/tasks.js` - Dashboard logic

🔧 Backend:
- `server.js` - Main server
- `config/db.js` - Database config
- `controllers/` - Business logic
- `routes/` - API endpoints
- `middleware/` - Auth verification

💾 Database:
- `database.sql` - Schema

📚 Docs:
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick reference
- `FILE-STRUCTURE.md` - File details

---

## Quick Command Reference

```bash
# Navigate to project
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"

# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# View logs
# Just check the terminal output

# Stop server
Ctrl+C

# View processes
Get-Process node

# Kill process
Stop-Process -Name node -Force
```

---

## What's Included

✅ Full authentication system (register, login, password reset)
✅ Task management (CRUD, filter, search)
✅ User profiles & settings
✅ Dashboard with statistics
✅ Dark/Light mode
✅ Responsive design
✅ Database with proper schema
✅ JWT security
✅ Error handling
✅ Complete documentation

---

## Next Steps

1. ✅ Install Node.js
2. ✅ Run `npm install`
3. ✅ Setup MySQL & database
4. ✅ Create `.env` file
5. ✅ Run `npm run dev`
6. ✅ Open in browser
7. ✅ Register & test

---

## Support

If you face any issues:
1. Check the troubleshooting section above
2. Look at console/terminal errors
3. Verify all configuration files
4. Check MySQL is running
5. Clear browser cache (Ctrl+Shift+Delete)

---

**Everything is ready! Follow the steps above and you'll have a fully functional task management system running in 15 minutes. 🎉**
