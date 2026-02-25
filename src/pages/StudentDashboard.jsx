import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import ConflictAlert from '../components/ConflictAlert';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { courses, registerCourse, getStudentCourses, checkConflict } = useCourse();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDay, setFilterDay] = useState('');
  const [conflict, setConflict] = useState(null);

  const registeredCourses = getStudentCourses(user.id);
  const registeredIds = registeredCourses.map(c => c.id);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDay = !filterDay || course.schedule.day === filterDay;
    return matchesSearch && matchesDay && !registeredIds.includes(course.id);
  });

  const handleRegister = (course) => {
    const conflictCourse = checkConflict(user.id, course);
    if (conflictCourse) {
      setConflict(conflictCourse);
      return;
    }
    registerCourse(user.id, course.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Available Courses</h1>

      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search courses..."
          className="input-field flex-1"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="input-field md:w-48"
          value={filterDay}
          onChange={(e) => setFilterDay(e.target.value)}
        >
          <option value="">All Days</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
        </select>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No courses found matching your criteria
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onAction={handleRegister}
              actionLabel="Register"
              disabled={course.enrolled >= course.capacity}
            />
          ))}
        </div>
      )}

      <ConflictAlert conflict={conflict} onClose={() => setConflict(null)} />
    </div>
  );
};

export default StudentDashboard;
