# Online Student Course Selection and Scheduling System

A modern, responsive React web application for managing student course registration and scheduling with role-based access control.

## 🚀 Features

### Student Features
- Browse and search available courses
- Filter courses by day
- Register for courses with automatic conflict detection
- View weekly timetable in calendar grid layout
- Drop registered courses
- View total credits

### Admin Features
- Add, edit, and delete courses
- View all students and their registrations
- Monitor schedule conflicts across all students
- Manage course capacity and enrollment

## 🛠️ Tech Stack

- **React 18** with Vite
- **React Router** for navigation
- **Context API** for state management
- **Tailwind CSS** for styling
- **Axios** for API calls (ready for backend integration)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── CourseCard.jsx
│   ├── ScheduleTable.jsx
│   └── ConflictAlert.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── StudentDashboard.jsx
│   ├── StudentSchedule.jsx
│   ├── RegisteredCourses.jsx
│   ├── AdminDashboard.jsx
│   ├── AdminStudents.jsx
│   └── AdminConflicts.jsx
├── context/            # Context API providers
│   ├── AuthContext.jsx
│   └── CourseContext.jsx
├── services/           # API service layer
│   └── api.js
├── routes/             # Route protection
│   └── ProtectedRoute.jsx
├── layouts/            # Layout components
│   └── DashboardLayout.jsx
├── utils/              # Utilities and mock data
│   └── mockData.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🏃 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd "c:\Users\HP\Desktop\FullStack\SDP 48"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Demo Credentials

**Admin Login:**
- Email: `admin@university.edu`
- Password: `admin123`

**Student Login:**
- Email: `student@university.edu`
- Password: `student123`

## 🎨 Tailwind CSS Setup

Tailwind CSS is already configured. Custom utility classes are defined in `src/index.css`:

- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.btn-danger` - Danger/delete button style
- `.input-field` - Form input style
- `.card` - Card container style

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🌐 Deployment

### Option 1: AWS Amplify

1. **Install AWS Amplify CLI**
```bash
npm install -g @aws-amplify/cli
```

2. **Configure Amplify**
```bash
amplify configure
```

3. **Initialize Amplify in your project**
```bash
amplify init
```

4. **Add hosting**
```bash
amplify add hosting
```
Select: "Hosting with Amplify Console"

5. **Deploy**
```bash
amplify publish
```

### Option 2: Amazon S3 + CloudFront

1. **Build the project**
```bash
npm run build
```

2. **Create S3 Bucket**
```bash
aws s3 mb s3://course-scheduling-app --region us-east-1
```

3. **Configure bucket for static website hosting**
```bash
aws s3 website s3://course-scheduling-app --index-document index.html --error-document index.html
```

4. **Upload build files**
```bash
aws s3 sync dist/ s3://course-scheduling-app --acl public-read
```

5. **Create CloudFront Distribution**
```bash
aws cloudfront create-distribution \
  --origin-domain-name course-scheduling-app.s3.amazonaws.com \
  --default-root-object index.html
```

6. **Update bucket policy** (Create `bucket-policy.json`):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::course-scheduling-app/*"
    }
  ]
}
```

Apply policy:
```bash
aws s3api put-bucket-policy --bucket course-scheduling-app --policy file://bucket-policy.json
```

### Environment Variables for Production

Create `.env.production`:
```
VITE_API_URL=https://your-api-domain.com/api
```

## 🔌 Backend Integration

The app is ready for backend integration. Update `src/services/api.js` to connect to your REST API:

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
```

## 📊 Mock Data Structure

The application uses mock data defined in `src/utils/mockData.js`. Structure:

**Users:**
```javascript
{
  id: number,
  email: string,
  password: string,
  role: 'admin' | 'student',
  name: string,
  studentId?: string
}
```

**Courses:**
```javascript
{
  id: number,
  code: string,
  name: string,
  credits: number,
  faculty: string,
  schedule: { day: string, time: string },
  description: string,
  capacity: number,
  enrolled: number
}
```

## 🧪 Testing

To add testing:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

## 📝 License

MIT License

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For support, email support@university.edu or open an issue in the repository.
