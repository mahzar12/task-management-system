# 📚 QUICK START GUIDE - Task Management System

## 🚀 Getting Started in 5 Minutes

### 1. **Setup Database**
```bash
# Open MySQL and run:
mysql -u root -p < database.sql
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Configure Environment**
```bash
# Copy .env.example to .env and update:
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
```

### 4. **Start Server**
```bash
npm run dev
```

### 5. **Open Application**
Visit: `http://localhost:5000/public/index.html`

---

## 📁 File Structure Overview

```
task-management-system/
│
├── 📄 **FRONTEND FILES** (public folder)
│   ├── index.html          → Login & Register pages
│   ├── dashboard.html      → Main dashboard interface
│   ├── css/style.css       → All styling (responsive, dark mode)
│   └── js/
│       ├── auth.js         → Login/Register logic
│       └── tasks.js        → Dashboard & task management
│
├── 🔧 **BACKEND FILES** (server-side)
│   ├── server.js           → Main Express server
│   ├── config/db.js        → MySQL connection
│   ├── middleware/auth.js  → JWT token verification
│   ├── controllers/
│   │   ├── authController.js  → User authentication logic
│   │   └── taskController.js  → Task CRUD operations
│   └── routes/
│       ├── auth.js         → /api/auth endpoints
│       └── tasks.js        → /api/tasks endpoints
│
├── 💾 **DATABASE**
│   └── database.sql        → MySQL schema
│
└── 📖 **DOCUMENTATION**
    ├── README.md           → Full documentation
    ├── .env.example        → Environment variables
    └── package.json        → Dependencies
```

---

## 🔑 Key Features Matrix

| Feature | Status | Location |
|---------|--------|----------|
| User Registration | ✅ | `public/index.html` + `authController.js` |
| User Login | ✅ | `public/index.html` + `authController.js` |
| JWT Authentication | ✅ | `middleware/auth.js` |
| Profile Management | ✅ | `dashboard.html` + `authController.js` |
| Password Change | ✅ | `dashboard.html` + `authController.js` |
| Forgot Password | ✅ | `index.html` + `authController.js` |
| Create Tasks | ✅ | `dashboard.html` + `taskController.js` |
| Edit Tasks | ✅ | `dashboard.html` + `taskController.js` |
| Delete Tasks | ✅ | `dashboard.html` + `taskController.js` |
| Mark Complete | ✅ | `dashboard.html` + `taskController.js` |
| Filter Tasks | ✅ | `tasks.js` |
| Search Tasks | ✅ | `tasks.js` |
| Dashboard Stats | ✅ | `dashboard.html` + `taskController.js` |
| Dark/Light Mode | ✅ | `style.css` + `auth.js` + `tasks.js` |
| Responsive Design | ✅ | `style.css` |
| Toast Notifications | ✅ | `auth.js` + `tasks.js` |

---

## 🌐 API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/register          → Create account
POST   /api/auth/login             → Sign in
POST   /api/auth/forgot-password   → Request password reset
POST   /api/auth/reset-password    → Reset with token
GET    /api/auth/profile           → Get user info (Protected)
PUT    /api/auth/profile           → Update profile (Protected)
PUT    /api/auth/change-password   → Change password (Protected)
```

### Tasks
```
GET    /api/tasks                  → Get all tasks (Protected)
POST   /api/tasks                  → Create task (Protected)
GET    /api/tasks/:id              → Get task (Protected)
PUT    /api/tasks/:id              → Update task (Protected)
DELETE /api/tasks/:id              → Delete task (Protected)
PATCH  /api/tasks/:id/toggle-status → Mark complete (Protected)
GET    /api/tasks/statistics       → Get stats (Protected)
```

---

## 🧪 Test Credentials

After registration, you can login with any credentials you create. For testing:

**Default Test Account:**
- Email: `test@example.com`
- Password: `Test@123456` (or any password you set during registration)

---

## 🎨 Styling System

### Color Palette
```css
Primary: #6366f1 (Indigo)
Secondary: #ec4899 (Pink)
Success: #10b981 (Green)
Danger: #ef4444 (Red)
Warning: #f59e0b (Amber)
Info: #0ea5e9 (Blue)
```

### Responsive Breakpoints
```css
Mobile: < 480px
Tablet: 480px - 768px
Desktop: 768px - 1024px
Large: > 1024px
```

---

## 🔒 Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens with expiration
- ✅ Protected API routes
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ CORS enabled
- ✅ Error handling
- ✅ Token verification middleware

---

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mysql2": "^3.6.0",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5",
  "body-parser": "^1.20.2",
  "nodemailer": "^6.9.7"
}
```

### Frontend
- Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
- No external libraries needed

---

## 🐛 Debugging Tips

### Browser Console
Press F12 to open DevTools and check:
- Network tab for API responses
- Console tab for JavaScript errors
- Application tab for stored tokens

### Server Logs
Terminal shows:
- API request logs
- Database connection status
- Error messages

### Common Issues

**1. Database Connection Failed**
```
✗ Check MySQL is running
✗ Verify credentials in .env
✗ Ensure database exists
```

**2. Token Expired**
```
✗ Clear localStorage (F12 → Application)
✗ Login again
✗ Check JWT_EXPIRE in .env
```

**3. CORS Error**
```
✗ Verify CORS is enabled in server.js
✗ Check frontend URL
✗ Hard refresh browser (Ctrl+Shift+R)
```

**4. Port Already in Use**
```bash
# Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -i :5000
kill -9 <PID>
```

---

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🚀 Deployment Checklist

Before going live:
- [ ] Set NODE_ENV=production
- [ ] Change JWT_SECRET to strong random value
- [ ] Set up proper email service
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure error logging
- [ ] Test all features
- [ ] Set up monitoring
- [ ] Document deployment process

---

## 📞 Quick Help

### Start Server
```bash
npm run dev      # Development
npm start        # Production
```

### View Server Status
```bash
curl http://localhost:5000/api/health
```

### Check Database
```bash
mysql -u root -p task_management_db -e "SELECT * FROM users;"
```

### Clear All Data (Dev Only)
```bash
mysql -u root -p task_management_db < database.sql
```

---

## 📈 Performance Tips

1. **Database**: Indexes are set on frequently queried columns
2. **Frontend**: Lazy load tasks as you scroll
3. **API**: Pagination set to 10 items per page
4. **Caching**: Consider localStorage for user preferences
5. **Images**: Use optimized profile pictures

---

## 🔄 Workflow Example

1. **User Registration** → Server validates → Password hashed → User stored
2. **User Login** → Credentials checked → JWT token generated → Token sent to frontend
3. **Create Task** → Frontend validates → API called with token → Task stored
4. **View Tasks** → Frontend requests with pagination → Database filtered → Tasks displayed
5. **Mark Complete** → Status updated → Statistics recalculated → UI refreshed
6. **Logout** → Token removed from localStorage → Redirect to login

---

## 📚 Additional Resources

### Learning Materials
- JWT: https://jwt.io/introduction
- Express.js: https://expressjs.com/
- MySQL: https://dev.mysql.com/doc/
- bcryptjs: https://www.npmjs.com/package/bcryptjs

### Tools
- Postman: API testing tool
- MySQL Workbench: Database management
- VS Code: Code editor

---

## 🎯 Next Steps

1. **Test Locally**: Register, login, create tasks
2. **Customize**: Modify colors, branding, features
3. **Deploy**: Follow deployment checklist
4. **Monitor**: Track user activity and errors
5. **Enhance**: Add more features as needed

---

## ✨ Feature Roadmap

Potential future additions:
- [ ] Email notifications
- [ ] Social login (Google, GitHub)
- [ ] Task categories
- [ ] Team collaboration
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Push notifications
- [ ] Task templates

---

**Created**: 2024
**Version**: 1.0.0
**Status**: Ready for Development & Deployment

🎉 **Everything is set up and ready to go!**
