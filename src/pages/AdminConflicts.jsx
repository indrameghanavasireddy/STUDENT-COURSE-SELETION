import { mockUsers } from '../utils/mockData';
import { useCourse } from '../context/CourseContext';

const AdminConflicts = () => {
  const { getStudentCourses } = useCourse();
  const students = mockUsers.filter(u => u.role === 'student');

  const conflicts = [];
  students.forEach(student => {
    const courses = getStudentCourses(student.id);
    for (let i = 0; i < courses.length; i++) {
      for (let j = i + 1; j < courses.length; j++) {
        if (
          courses[i].schedule.day === courses[j].schedule.day &&
          courses[i].schedule.time === courses[j].schedule.time
        ) {
          conflicts.push({
            student,
            course1: courses[i],
            course2: courses[j]
          });
        }
      }
    }
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Schedule Conflict Reports</h1>

      {conflicts.length === 0 ? (
        <div className="card text-center py-12">
          <span className="text-5xl mb-4 block">✅</span>
          <p className="text-gray-500 text-lg">No schedule conflicts detected</p>
        </div>
      ) : (
        <div className="space-y-4">
          {conflicts.map((conflict, idx) => (
            <div key={idx} className="card border-l-4 border-red-500">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-red-600 mb-2">
                    Conflict for {conflict.student.name}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-red-50 p-3 rounded">
                      <p className="font-semibold">{conflict.course1.code} - {conflict.course1.name}</p>
                      <p className="text-sm text-gray-600">
                        {conflict.course1.schedule.day}, {conflict.course1.schedule.time}
                      </p>
                    </div>
                    <div className="bg-red-50 p-3 rounded">
                      <p className="font-semibold">{conflict.course2.code} - {conflict.course2.name}</p>
                      <p className="text-sm text-gray-600">
                        {conflict.course2.schedule.day}, {conflict.course2.schedule.time}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminConflicts;
