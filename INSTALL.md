# 🚀 Installation & Run Instructions

## Step-by-Step Guide to Get Started

### Step 1: Verify Node.js Installation

Open terminal and check Node.js version:
```bash
node --version
```
Should be v16 or higher. If not installed, download from [nodejs.org](https://nodejs.org)

### Step 2: Navigate to Project Directory

```bash
cd "c:\Users\HP\Desktop\FullStack\SDP 48"
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install:
- React 18
- React Router DOM
- Axios
- Tailwind CSS
- Vite
- All other dependencies

**Expected output:**
```
added 200+ packages in 30s
```

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Step 5: Open in Browser

Open your browser and go to:
```
http://localhost:3000
```

### Step 6: Login with Demo Credentials

**Admin Login:**
- Email: `admin@university.edu`
- Password: `admin123`

**Student Login:**
- Email: `student@university.edu`
- Password: `student123`

---

## 🎯 What to Test

### As Student:
1. ✅ Login with student credentials
2. ✅ Browse available courses
3. ✅ Search for courses
4. ✅ Filter by day
5. ✅ Register for a course
6. ✅ Try to register for conflicting course (should show alert)
7. ✅ View "My Schedule" - see weekly timetable
8. ✅ View "Registered Courses"
9. ✅ Drop a course
10. ✅ Logout

### As Admin:
1. ✅ Login with admin credentials
2. ✅ View all courses
3. ✅ Click "Add Course" button
4. ✅ Fill form and add new course
5. ✅ Edit an existing course
6. ✅ Delete a course
7. ✅ Go to "Students" tab - view all students
8. ✅ Go to "Conflict Reports" - check for conflicts
9. ✅ Logout

---

## 📦 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates optimized files in `dist/` folder.

Preview production build:
```bash
npm run preview
```

---

## 🔧 Troubleshooting

### Issue: Port 3000 already in use

**Solution:**
```bash
npx kill-port 3000
```

Or run on different port:
```bash
npm run dev -- --port 3001
```

### Issue: Module not found errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind styles not showing

**Solution:**
1. Stop dev server (Ctrl+C)
2. Restart: `npm run dev`
3. Hard refresh browser (Ctrl+Shift+R)

### Issue: Can't login

**Solution:**
1. Open browser console (F12)
2. Check for errors
3. Clear localStorage:
   ```javascript
   localStorage.clear()
   ```
4. Refresh page

---

## 📁 Project Structure Overview

```
SDP 48/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── context/        # State management
│   ├── services/       # API layer
│   ├── routes/         # Route protection
│   ├── layouts/        # Layout wrappers
│   └── utils/          # Utilities & mock data
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── tailwind.config.js  # Tailwind config
└── README.md           # Documentation
```

---

## 🎨 Features Included

### ✅ Authentication
- Login (Admin/Student)
- Registration (Student)
- Role-based access
- Protected routes

### ✅ Student Features
- Browse courses
- Search & filter
- Register courses
- Conflict detection
- Weekly schedule view
- Drop courses

### ✅ Admin Features
- Add/Edit/Delete courses
- View students
- Conflict reports
- Course management

### ✅ UI/UX
- Responsive design
- Modern interface
- Loading states
- Error handling
- Confirmation dialogs

---

## 📚 Documentation

- **README.md** - Project overview
- **SETUP.md** - Detailed setup guide
- **DEPLOYMENT.md** - AWS deployment guide
- **PROJECT_SUMMARY.md** - Complete features list
- **QUICK_REFERENCE.md** - Developer quick reference
- **mock-api.json** - API data structure

---

## 🚀 Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Run dev server (`npm run dev`)
3. ✅ Test all features
4. 📝 Customize as needed
5. 🔌 Connect to backend API (optional)
6. 🌐 Deploy to AWS

---

## 💡 Tips

- **Hot Reload**: Changes auto-refresh in browser
- **Console**: Check browser console (F12) for errors
- **State**: Data stored in localStorage persists
- **Reset**: Use `localStorage.clear()` to reset data
- **Responsive**: Test on mobile, tablet, desktop

---

## 📞 Need Help?

1. Check console for errors (F12)
2. Review documentation files
3. Check mock data in `src/utils/mockData.js`
4. Verify all files are present
5. Ensure Node.js v16+ installed

---

## ✅ Success Indicators

You'll know it's working when:
- ✅ Dev server starts without errors
- ✅ Browser opens to login page
- ✅ Can login with demo credentials
- ✅ Can navigate between pages
- ✅ Can register/drop courses
- ✅ Schedule displays correctly
- ✅ No console errors

---

## 🎉 You're All Set!

The application is now running. Explore all features and customize as needed.

**Happy Coding! 🚀**

---

## Quick Commands Reference

```bash
# Install
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Kill port 3000
npx kill-port 3000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json && npm install
```
