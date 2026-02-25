# Setup Instructions

## Quick Start Guide

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React 18
- React Router DOM
- Axios
- Tailwind CSS
- Vite

### 2. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 3. Login with Demo Credentials

**Admin Account:**
- Email: `admin@university.edu`
- Password: `admin123`

**Student Account:**
- Email: `student@university.edu`
- Password: `student123`

---

## Tailwind CSS Setup (Already Configured)

The project comes with Tailwind CSS pre-configured. Here's what's included:

### Configuration Files:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `src/index.css` - Global styles with Tailwind directives

### Custom Utility Classes:
```css
.btn-primary      /* Blue primary button */
.btn-secondary    /* Gray secondary button */
.btn-danger       /* Red danger button */
.input-field      /* Styled input field */
.card             /* Card container */
```

### Usage Example:
```jsx
<button className="btn-primary">Click Me</button>
<input className="input-field" type="text" />
<div className="card">Content here</div>
```

---

## Project Structure Explained

```
src/
├── components/              # Reusable UI components
│   ├── Navbar.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Side navigation menu
│   ├── CourseCard.jsx      # Course display card
│   ├── ScheduleTable.jsx   # Weekly timetable grid
│   └── ConflictAlert.jsx   # Conflict warning modal
│
├── pages/                   # Page components (routes)
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Student registration
│   ├── StudentDashboard.jsx    # Browse courses
│   ├── StudentSchedule.jsx     # Weekly schedule view
│   ├── RegisteredCourses.jsx   # Student's courses
│   ├── AdminDashboard.jsx      # Manage courses
│   ├── AdminStudents.jsx       # View students
│   └── AdminConflicts.jsx      # Conflict reports
│
├── context/                 # State management
│   ├── AuthContext.jsx     # Authentication state
│   └── CourseContext.jsx   # Course & registration state
│
├── services/                # API layer
│   └── api.js              # API service functions
│
├── routes/                  # Route configuration
│   └── ProtectedRoute.jsx  # Route protection HOC
│
├── layouts/                 # Layout components
│   └── DashboardLayout.jsx # Main dashboard layout
│
├── utils/                   # Utilities
│   └── mockData.js         # Mock data for development
│
├── App.jsx                  # Main app with routing
├── main.jsx                 # React entry point
└── index.css                # Global styles
```

---

## Available Scripts

### Development
```bash
npm run dev
```
Starts development server with hot reload at `http://localhost:3000`

### Build
```bash
npm run build
```
Creates optimized production build in `dist/` folder

### Preview
```bash
npm run preview
```
Preview production build locally

---

## Features Overview

### Authentication
- Role-based login (Admin/Student)
- Student registration
- Protected routes
- Persistent sessions (localStorage)

### Student Features
- Browse available courses
- Search courses by name/code
- Filter by day of week
- Register for courses
- Automatic conflict detection
- Drop courses
- View weekly timetable
- Track total credits

### Admin Features
- Add new courses
- Edit existing courses
- Delete courses
- View all students
- Monitor registrations
- Detect schedule conflicts

---

## Mock Data

The application uses mock data for development. Located in `src/utils/mockData.js`:

### Users
- 1 Admin account
- 2 Student accounts

### Courses
- 8 sample courses
- Various schedules across the week
- Different credit values

### Registrations
- Pre-populated student registrations
- Stored in localStorage

---

## State Management

### AuthContext
Manages:
- User authentication state
- Login/logout functionality
- User session persistence

### CourseContext
Manages:
- Course list
- Student registrations
- Course operations (add, edit, delete)
- Registration operations (register, drop)
- Conflict detection

---

## Styling Guide

### Color Scheme
- Primary: Blue (`#2563eb`)
- Secondary: Gray (`#64748b`)
- Success: Green
- Danger: Red
- Background: Light gray (`#f3f4f6`)

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### Component Patterns
```jsx
// Card pattern
<div className="card">
  <h3 className="text-lg font-bold">Title</h3>
  <p className="text-gray-600">Content</p>
</div>

// Button pattern
<button className="btn-primary">Action</button>

// Input pattern
<input className="input-field" type="text" />
```

---

## Backend Integration

To connect to a real backend:

### 1. Update API Service (`src/services/api.js`)

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add authentication token
api.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export const authService = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  register: (userData) => 
    api.post('/auth/register', userData)
};

export const courseService = {
  getAllCourses: () => api.get('/courses'),
  getCourseById: (id) => api.get(`/courses/${id}`),
  createCourse: (data) => api.post('/courses', data),
  updateCourse: (id, data) => api.put(`/courses/${id}`, data),
  deleteCourse: (id) => api.delete(`/courses/${id}`)
};

export const registrationService = {
  register: (studentId, courseId) => 
    api.post('/registrations', { studentId, courseId }),
  
  drop: (studentId, courseId) => 
    api.delete(`/registrations/${studentId}/${courseId}`),
  
  getStudentRegistrations: (studentId) => 
    api.get(`/registrations/student/${studentId}`)
};
```

### 2. Create Environment File

Create `.env.local`:
```
VITE_API_URL=http://localhost:3000/api
```

### 3. Update Context to Use API

Replace mock data calls with API calls in `CourseContext.jsx` and `AuthContext.jsx`.

---

## Testing JSON Server (Optional)

To test with a mock REST API:

### 1. Install JSON Server
```bash
npm install -g json-server
```

### 2. Start JSON Server
```bash
json-server --watch mock-api.json --port 3001
```

### 3. Update Environment
```
VITE_API_URL=http://localhost:3001
```

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- --port 3001
```

### Tailwind Styles Not Working
```bash
# Rebuild Tailwind
npm run build
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working
- Check if files are saved
- Restart dev server
- Clear browser cache

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Next Steps

1. ✅ Install dependencies
2. ✅ Start development server
3. ✅ Login and explore features
4. 📝 Customize styling
5. 🔌 Connect to backend API
6. 🚀 Deploy to production

---

## Support

For issues or questions:
- Check README.md
- Check DEPLOYMENT.md for deployment help
- Review code comments
- Check console for errors

---

## Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
