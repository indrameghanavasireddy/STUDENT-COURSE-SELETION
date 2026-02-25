import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';

const RegisteredCourses = () => {
  const { user } = useAuth();
  const { getStudentCourses, dropCourse } = useCourse();
  const registeredCourses = getStudentCourses(user.id);

  const handleDrop = (course) => {
    if (confirm(`Are you sure you want to drop ${course.name}?`)) {
      dropCourse(user.id, course.id);
    }
  };

  const totalCredits = registeredCourses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Registered Courses</h1>
        <div className="bg-green-100 px-4 py-2 rounded-lg">
          <span className="text-green-800 font-semibold">
            Total: {registeredCourses.length} courses ({totalCredits} credits)
          </span>
        </div>
      </div>

      {registeredCourses.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 text-lg">No courses registered yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registeredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onAction={handleDrop}
              actionLabel="Drop Course"
              actionVariant="danger"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RegisteredCourses;
