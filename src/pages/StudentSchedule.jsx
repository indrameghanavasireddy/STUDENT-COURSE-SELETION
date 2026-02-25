import { useAuth } from '../context/AuthContext';
import { useCourse } from '../context/CourseContext';
import ScheduleTable from '../components/ScheduleTable';

const StudentSchedule = () => {
  const { user } = useAuth();
  const { getStudentCourses } = useCourse();
  const registeredCourses = getStudentCourses(user.id);

  const totalCredits = registeredCourses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Weekly Schedule</h1>
        <div className="bg-blue-100 px-4 py-2 rounded-lg">
          <span className="text-blue-800 font-semibold">
            Total Credits: {totalCredits}
          </span>
        </div>
      </div>

      {registeredCourses.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 text-lg">No courses registered yet</p>
          <p className="text-gray-400 mt-2">Go to Available Courses to register</p>
        </div>
      ) : (
        <ScheduleTable courses={registeredCourses} />
      )}
    </div>
  );
};

export default StudentSchedule;
