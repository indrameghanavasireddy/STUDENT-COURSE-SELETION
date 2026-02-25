const ConflictAlert = ({ conflict, onClose }) => {
  if (!conflict) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <div className="flex items-start gap-3">
          <span className="text-3xl">⚠️</span>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-red-600 mb-2">Schedule Conflict!</h3>
            <p className="text-gray-700 mb-4">
              This course conflicts with <strong>{conflict.name}</strong> ({conflict.code}) 
              scheduled on {conflict.schedule.day} at {conflict.schedule.time}.
            </p>
            <button onClick={onClose} className="btn-primary w-full">
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConflictAlert;
