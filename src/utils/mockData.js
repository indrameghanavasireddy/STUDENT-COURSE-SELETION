export const mockUsers = [
  { id: 1, email: 'admin@university.edu', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 2, email: 'student@university.edu', password: 'student123', role: 'student', name: 'John Doe', studentId: 'S001' },
  { id: 3, email: 'jane@university.edu', password: 'student123', role: 'student', name: 'Jane Smith', studentId: 'S002' }
];

export const mockCourses = [
  {
    id: 1,
    code: 'CS101',
    name: 'Introduction to Programming',
    credits: 3,
    faculty: 'Dr. Sarah Johnson',
    schedule: { day: 'Monday', time: '09:00-10:30' },
    description: 'Fundamentals of programming using Python',
    capacity: 30,
    enrolled: 25
  },
  {
    id: 2,
    code: 'CS201',
    name: 'Data Structures',
    credits: 4,
    faculty: 'Dr. Michael Chen',
    schedule: { day: 'Tuesday', time: '10:00-11:30' },
    description: 'Advanced data structures and algorithms',
    capacity: 25,
    enrolled: 20
  },
  {
    id: 3,
    code: 'CS301',
    name: 'Database Systems',
    credits: 3,
    faculty: 'Dr. Emily Brown',
    schedule: { day: 'Wednesday', time: '14:00-15:30' },
    description: 'Relational databases and SQL',
    capacity: 30,
    enrolled: 18
  },
  {
    id: 4,
    code: 'CS202',
    name: 'Web Development',
    credits: 3,
    faculty: 'Dr. Robert Wilson',
    schedule: { day: 'Monday', time: '14:00-15:30' },
    description: 'Modern web development with React',
    capacity: 28,
    enrolled: 22
  },
  {
    id: 5,
    code: 'CS302',
    name: 'Software Engineering',
    credits: 4,
    faculty: 'Dr. Lisa Anderson',
    schedule: { day: 'Thursday', time: '09:00-10:30' },
    description: 'Software development lifecycle and methodologies',
    capacity: 25,
    enrolled: 15
  },
  {
    id: 6,
    code: 'CS401',
    name: 'Machine Learning',
    credits: 4,
    faculty: 'Dr. David Lee',
    schedule: { day: 'Friday', time: '10:00-11:30' },
    description: 'Introduction to ML algorithms and applications',
    capacity: 20,
    enrolled: 19
  },
  {
    id: 7,
    code: 'CS203',
    name: 'Computer Networks',
    credits: 3,
    faculty: 'Dr. Amanda White',
    schedule: { day: 'Tuesday', time: '14:00-15:30' },
    description: 'Network protocols and architecture',
    capacity: 30,
    enrolled: 24
  },
  {
    id: 8,
    code: 'CS303',
    name: 'Operating Systems',
    credits: 4,
    faculty: 'Dr. James Taylor',
    schedule: { day: 'Monday', time: '10:00-11:30' },
    description: 'OS concepts and system programming',
    capacity: 25,
    enrolled: 21
  }
];

export const mockRegistrations = [
  { studentId: 2, courseId: 1 },
  { studentId: 2, courseId: 3 },
  { studentId: 3, courseId: 1 },
  { studentId: 3, courseId: 2 }
];
