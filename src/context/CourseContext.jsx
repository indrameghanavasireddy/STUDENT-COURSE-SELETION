import { createContext, useContext, useState, useEffect } from 'react';
import { mockCourses, mockRegistrations } from '../utils/mockData';

const CourseContext = createContext();

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) throw new Error('useCourse must be used within CourseProvider');
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCourses(mockCourses);
    const storedRegs = localStorage.getItem('registrations');
    setRegistrations(storedRegs ? JSON.parse(storedRegs) : mockRegistrations);
  }, []);

  const addCourse = (course) => {
    const newCourse = { ...course, id: Date.now() };
    setCourses([...courses, newCourse]);
  };

  const updateCourse = (id, updatedCourse) => {
    setCourses(courses.map(c => c.id === id ? { ...c, ...updatedCourse } : c));
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter(c => c.id !== id));
    setRegistrations(registrations.filter(r => r.courseId !== id));
  };

  const registerCourse = (studentId, courseId) => {
    const newReg = { studentId, courseId };
    const updated = [...registrations, newReg];
    setRegistrations(updated);
    localStorage.setItem('registrations', JSON.stringify(updated));
  };

  const dropCourse = (studentId, courseId) => {
    const updated = registrations.filter(
      r => !(r.studentId === studentId && r.courseId === courseId)
    );
    setRegistrations(updated);
    localStorage.setItem('registrations', JSON.stringify(updated));
  };

  const getStudentCourses = (studentId) => {
    const studentRegs = registrations.filter(r => r.studentId === studentId);
    return courses.filter(c => studentRegs.some(r => r.courseId === c.id));
  };

  const checkConflict = (studentId, newCourse) => {
    const studentCourses = getStudentCourses(studentId);
    return studentCourses.find(c => 
      c.schedule.day === newCourse.schedule.day && 
      c.schedule.time === newCourse.schedule.time
    );
  };

  return (
    <CourseContext.Provider value={{
      courses,
      registrations,
      loading,
      addCourse,
      updateCourse,
      deleteCourse,
      registerCourse,
      dropCourse,
      getStudentCourses,
      checkConflict
    }}>
      {children}
    </CourseContext.Provider>
  );
};
