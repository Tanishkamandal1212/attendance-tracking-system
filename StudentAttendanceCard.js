"use client";

const StudentAttendanceCard = ({ attendance = [] }) => {
  const totalDays = attendance.length;
  const presentDays = attendance.filter((day) => day.present).length;
  const percentage = totalDays ? Math.round((presentDays / totalDays) * 100) : "-";

  return (
    <div className="bg-white p-4 rounded-md w-40 text-center">
      <h1 className="text-xl font-semibold">{percentage}%</h1>
      <span className="text-sm text-gray-400">Attendance</span>
    </div>
  );
};

export default StudentAttendanceCard;
