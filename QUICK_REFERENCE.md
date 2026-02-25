# Quick Reference Guide

## 🚀 Installation & Running

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@university.edu | admin123 |
| Student | student@university.edu | student123 |
| Student | jane@university.edu | student123 |

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app with routing |
| `src/context/AuthContext.jsx` | Authentication state |
| `src/context/CourseContext.jsx` | Course management state |
| `src/utils/mockData.js` | Mock data |
| `src/services/api.js` | API service layer |
| `tailwind.config.js` | Tailwind configuration |
| `vite.config.js` | Vite configuration |

---

## 🎨 Custom CSS Classes

```css
.btn-primary      /* Blue button */
.btn-secondary    /* Gray button */
.btn-danger       /* Red button */
.input-field      /* Styled input */
.card             /* Card container */
```

---

## 🧩 Component Usage

### CourseCard
```jsx
<CourseCard 
  course={courseObject}
  onAction={handleFunction}
  actionLabel="Register"
  actionVariant="primary"
  disabled={false}
/>
```

### ScheduleTable
```jsx
<ScheduleTable courses={coursesArray} />
```

### ConflictAlert
```jsx
<ConflictAlert 
  conflict={conflictCourse}
  onClose={() => setConflict(null)}
/>
```

---

## 🔐 Context Hooks

### useAuth
```jsx
const { user, login, logout, loading } = useAuth();

// Login
login(userData);

// Logout
logout();

// Check user
if (user?.role === 'admin') { }
```

### useCourse
```jsx
const {
  courses,
  registrations,
  addCourse,
  updateCourse,
  deleteCourse,
  registerCourse,
  dropCourse,
  getStudentCourses,
  checkConflict
} = useCourse();

// Register course
registerCourse(studentId, courseId);

// Check conflict
const conflict = checkConflict(studentId, course);

// Get student courses
const myCourses = getStudentCourses(studentId);
```

---

## 🛣️ Routes

| Path | Component | Access |
|------|-----------|--------|
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/student/dashboard` | StudentDashboard | Student |
| `/student/schedule` | StudentSchedule | Student |
| `/student/registered` | RegisteredCourses | Student |
| `/admin/dashboard` | AdminDashboard | Admin |
| `/admin/students` | AdminStudents | Admin |
| `/admin/conflicts` | AdminConflicts | Admin |

---

## 🔧 Environment Variables

Create `.env.local`:
```
VITE_API_URL=http://localhost:3000/api
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📦 Adding New Features

### Add New Page
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add sidebar link in `src/components/Sidebar.jsx`

### Add New API Endpoint
1. Add function in `src/services/api.js`
2. Use in component with try/catch
3. Update context if needed

### Add New Context
1. Create in `src/context/`
2. Wrap in `src/App.jsx`
3. Create custom hook
4. Use in components

---

## 🎯 Common Tasks

### Add New Course (Admin)
```javascript
const newCourse = {
  code: 'CS404',
  name: 'Cloud Computing',
  credits: 3,
  faculty: 'Dr. Smith',
  schedule: { day: 'Monday', time: '09:00-10:30' },
  description: 'AWS and cloud services',
  capacity: 30,
  enrolled: 0
};
addCourse(newCourse);
```

### Register Student for Course
```javascript
const studentId = user.id;
const courseId = course.id;

// Check conflict first
const conflict = checkConflict(studentId, course);
if (!conflict) {
  registerCourse(studentId, courseId);
}
```

### Drop Course
```javascript
dropCourse(studentId, courseId);
```

---

## 🐛 Debugging

### Check Auth State
```javascript
console.log('User:', user);
console.log('Loading:', loading);
```

### Check Course State
```javascript
console.log('Courses:', courses);
console.log('Registrations:', registrations);
```

### Check localStorage
```javascript
console.log('Stored User:', localStorage.getItem('user'));
console.log('Stored Registrations:', localStorage.getItem('registrations'));
```

### Clear localStorage
```javascript
localStorage.clear();
```

---

## 🎨 Tailwind Utilities

### Layout
```jsx
<div className="flex items-center justify-between">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
<div className="container mx-auto px-4">
```

### Spacing
```jsx
<div className="p-6">        {/* padding */}
<div className="m-4">        {/* margin */}
<div className="space-y-4">  {/* vertical spacing */}
<div className="gap-6">      {/* grid/flex gap */}
```

### Colors
```jsx
<div className="bg-blue-600 text-white">
<div className="bg-gray-100 text-gray-800">
<div className="bg-red-600 text-white">
```

### Typography
```jsx
<h1 className="text-3xl font-bold">
<p className="text-sm text-gray-600">
<span className="font-semibold">
```

---

## 📊 Data Structure

### Course Object
```javascript
{
  id: 1,
  code: "CS101",
  name: "Programming",
  credits: 3,
  faculty: "Dr. Smith",
  schedule: {
    day: "Monday",
    time: "09:00-10:30"
  },
  description: "Intro to programming",
  capacity: 30,
  enrolled: 25
}
```

### User Object
```javascript
{
  id: 1,
  email: "user@example.com",
  role: "student",
  name: "John Doe",
  studentId: "S001"
}
```

---

## 🚀 Deployment Commands

### AWS Amplify
```bash
amplify init
amplify add hosting
amplify publish
```

### S3 + CloudFront
```bash
npm run build
aws s3 sync dist/ s3://your-bucket --delete
aws cloudfront create-invalidation --distribution-id ID --paths "/*"
```

---

## 🔍 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | `npx kill-port 3000` |
| Styles not working | `npm run build` |
| Module not found | `rm -rf node_modules && npm install` |
| Hot reload broken | Restart dev server |
| Login not working | Check console, clear localStorage |
| Conflicts not showing | Check schedule format |

---

## 📚 Documentation Files

- `README.md` - Project overview
- `SETUP.md` - Setup instructions
- `DEPLOYMENT.md` - Deployment guide
- `PROJECT_SUMMARY.md` - Complete feature list
- `mock-api.json` - API structure

---

## 🎯 Testing Checklist

### Student Flow
- [ ] Register new account
- [ ] Login as student
- [ ] Browse courses
- [ ] Search courses
- [ ] Filter by day
- [ ] Register for course
- [ ] Check conflict detection
- [ ] View schedule
- [ ] View registered courses
- [ ] Drop course
- [ ] Logout

### Admin Flow
- [ ] Login as admin
- [ ] View all courses
- [ ] Add new course
- [ ] Edit course
- [ ] Delete course
- [ ] View students
- [ ] Check conflict reports
- [ ] Logout

---

## 💡 Tips

1. **Use Context Hooks**: Always use `useAuth()` and `useCourse()` instead of direct context
2. **Check User Role**: Use `user?.role === 'admin'` for role checks
3. **Handle Loading**: Always show loading states
4. **Error Handling**: Wrap API calls in try/catch
5. **Responsive Design**: Test on mobile, tablet, desktop
6. **Clear Data**: Use `localStorage.clear()` to reset

---

## 🔗 Useful Links

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)
- [AWS Amplify Docs](https://docs.amplify.aws)

---

## 📞 Quick Help

**Can't login?**
- Use demo credentials above
- Clear localStorage
- Check console for errors

**Styles broken?**
- Restart dev server
- Check Tailwind config
- Clear browser cache

**Need to reset data?**
```javascript
localStorage.clear();
window.location.reload();
```

**Want to add backend?**
- Update `src/services/api.js`
- Replace mock data with API calls
- Add authentication tokens

---

## ✅ Pre-Deployment Checklist

- [ ] All features working
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] Environment variables set
- [ ] Build succeeds
- [ ] Preview build works
- [ ] Documentation updated
- [ ] Demo credentials work

---

**Happy Coding! 🚀**
