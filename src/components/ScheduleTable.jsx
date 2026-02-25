const ScheduleTable = ({ courses }) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    '09:00-10:30',
    '10:00-11:30',
    '11:00-12:30',
    '14:00-15:30',
    '15:00-16:30',
    '16:00-17:30'
  ];

  const getCourseForSlot = (day, time) => {
    return courses.find(c => c.schedule.day === day && c.schedule.time === time);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse bg-white shadow-lg rounded-lg">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="border border-gray-300 px-4 py-3 text-left">Time</th>
            {days.map(day => (
              <th key={day} className="border border-gray-300 px-4 py-3 text-center">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(time => (
            <tr key={time} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-3 font-semibold text-sm bg-gray-50">
                {time}
              </td>
              {days.map(day => {
                const course = getCourseForSlot(day, time);
                return (
                  <td key={`${day}-${time}`} className="border border-gray-300 px-4 py-3">
                    {course ? (
                      <div className="bg-blue-100 p-2 rounded">
                        <p className="font-semibold text-sm text-blue-900">{course.code}</p>
                        <p className="text-xs text-blue-700">{course.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{course.faculty}</p>
                      </div>
                    ) : (
                      <div className="text-center text-gray-400 text-sm">-</div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleTable;
