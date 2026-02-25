const CourseCard = ({ course, onAction, actionLabel, actionVariant = 'primary', disabled }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{course.name}</h3>
          <p className="text-sm text-gray-500">{course.code}</p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          {course.credits} Credits
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Faculty:</span> {course.faculty}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Schedule:</span> {course.schedule.day}, {course.schedule.time}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Capacity:</span> {course.enrolled}/{course.capacity}
        </p>
        {course.description && (
          <p className="text-sm text-gray-500 mt-2">{course.description}</p>
        )}
      </div>

      {onAction && (
        <button
          onClick={() => onAction(course)}
          disabled={disabled}
          className={`w-full ${
            actionVariant === 'danger' ? 'btn-danger' : 'btn-primary'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default CourseCard;
