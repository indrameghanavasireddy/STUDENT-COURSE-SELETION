import { mockUsers } from '../utils/mockData';
import { useCourse } from '../context/CourseContext';

const AdminStudents = () => {
  const { getStudentCourses } = useCourse();
  const students = mockUsers.filter(u => u.role === 'student');

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Students</h1>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">Student ID</th>
              <th className="text-left py-3 px-4">Name</th>
              <th className="text-left py-3 px-4">Email</th>
              <th className="text-left py-3 px-4">Registered Courses</th>
              <th className="text-left py-3 px-4">Total Credits</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => {
              const courses = getStudentCourses(student.id);
              const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
              return (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{student.studentId}</td>
                  <td className="py-3 px-4">{student.name}</td>
                  <td className="py-3 px-4">{student.email}</td>
                  <td className="py-3 px-4">{courses.length}</td>
                  <td className="py-3 px-4">{totalCredits}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudents;
