# MySQL Setup Guide - Task Management System

## Quick Setup (Windows)

### Option 1: Download MySQL Community Edition (Recommended)
1. Go to https://dev.mysql.com/downloads/mysql/
2. Download MySQL Community Server 8.0 (x64 MSI Installer)
3. Run the installer and follow the wizard:
   - Choose "MySQL Server 8.0.xx" setup type
   - Choose "Standalone MySQL Server"
   - MySQL Port: 3306 (default)
   - MySQL Server Instance Configuration Name: MySQL80
   - Windows Service Name: MySQL80
   - Set root password: `root` (or your preferred password)
4. Complete the installation

### Option 2: Using Windows Package Manager (if winget is updated)
```powershell
winget install MySQL.Server -y
```

### Option 3: Download Pre-configured for Development
Download from: https://dev.mysql.com/downloads/installer/

---

## Create Database & User

After MySQL installation, run these commands:

### Using Command Prompt:
```cmd
mysql -u root -p
```
When prompted, enter your root password (default: `root`)

### Inside MySQL:
```sql
-- Create database
CREATE DATABASE task_management_db;

-- Use the database
USE task_management_db;

-- Run the schema import
SOURCE C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system\database.sql;

-- Create dedicated user (optional but recommended)
CREATE USER 'taskuser'@'localhost' IDENTIFIED BY 'taskpass';
GRANT ALL PRIVILEGES ON task_management_db.* TO 'taskuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## Verify Database Setup

```cmd
mysql -u root -p -e "USE task_management_db; SHOW TABLES;"
```

Expected output:
```
+-----------------------------+
| Tables_in_task_management_db |
+-----------------------------+
| tasks                       |
| users                       |
+-----------------------------+
```

---

## Update .env File

After MySQL is running, update `.env` in your project with:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=task_management_db
DB_PORT=3306
```

If you created a separate user:
```
DB_USER=taskuser
DB_PASSWORD=taskpass
```

---

## Troubleshooting

### MySQL Service Not Starting
- Run: `net start MySQL80` (or your service name)
- Check Windows Services (services.msc)

### Port Already in Use
- Change `DB_PORT` in `.env` if port 3306 is occupied
- Check what's using the port: `netstat -ano | findstr :3306`

### Cannot Connect
- Verify MySQL is running: `mysql --version`
- Check credentials in .env file
- Ensure MySQL service started successfully

### Database Already Exists Error
Drop existing first:
```sql
DROP DATABASE IF EXISTS task_management_db;
```

---

## Start the Application

After MySQL setup:
```cmd
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"
npm run dev
```

Server will start on http://localhost:5000

---

## Test the Application

1. Open browser: http://localhost:5000/public/index.html
2. Click "Sign Up" and create account
3. Use email: test@example.com, password: Test@123456
4. Login and test all features

---

## Default .env for Development

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=task_management_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
FRONTEND_URL=http://localhost:5000
```

---

## Need Help?

Check logs in terminal when running `npm run dev`. Most issues are:
- MySQL not running
- Wrong password in .env
- Database not created
- Port 5000 already in use (change `PORT` in .env)
