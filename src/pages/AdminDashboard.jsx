import { useState } from 'react';
import { useCourse } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';

const AdminDashboard = () => {
  const { courses, addCourse, updateCourse, deleteCourse } = useCourse();
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    credits: 3,
    faculty: '',
    day: 'Monday',
    time: '09:00-10:30',
    description: '',
    capacity: 30,
    enrolled: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const courseData = {
      code: formData.code,
      name: formData.name,
      credits: parseInt(formData.credits),
      faculty: formData.faculty,
      schedule: { day: formData.day, time: formData.time },
      description: formData.description,
      capacity: parseInt(formData.capacity),
      enrolled: parseInt(formData.enrolled)
    };

    if (editingCourse) {
      updateCourse(editingCourse.id, courseData);
    } else {
      addCourse(courseData);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      credits: 3,
      faculty: '',
      day: 'Monday',
      time: '09:00-10:30',
      description: '',
      capacity: 30,
      enrolled: 0
    });
    setShowForm(false);
    setEditingCourse(null);
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      code: course.code,
      name: course.name,
      credits: course.credits,
      faculty: course.faculty,
      day: course.schedule.day,
      time: course.schedule.time,
      description: course.description,
      capacity: course.capacity,
      enrolled: course.enrolled
    });
    setShowForm(true);
  };

  const handleDelete = (course) => {
    if (confirm(`Delete ${course.name}?`)) {
      deleteCourse(course.id);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Courses</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Course'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">
            {editingCourse ? 'Edit Course' : 'Add New Course'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Course Code</label>
              <input
                type="text"
                className="input-field"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Course Name</label>
              <input
                type="text"
                className="input-field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Credits</label>
              <input
                type="number"
                className="input-field"
                value={formData.credits}
                onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Faculty</label>
              <input
                type="text"
                className="input-field"
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Day</label>
              <select
                className="input-field"
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
              >
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Time</label>
              <input
                type="text"
                className="input-field"
                placeholder="09:00-10:30"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Capacity</label>
              <input
                type="number"
                className="input-field"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Enrolled</label>
              <input
                type="number"
                className="input-field"
                value={formData.enrolled}
                onChange={(e) => setFormData({ ...formData, enrolled: e.target.value })}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                className="input-field"
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="md:col-span-2 flex gap-4">
              <button type="submit" className="btn-primary flex-1">
                {editingCourse ? 'Update Course' : 'Add Course'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="card">
            <CourseCard course={course} />
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleEdit(course)} className="btn-secondary flex-1">
                Edit
              </button>
              <button onClick={() => handleDelete(course)} className="btn-danger flex-1">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
