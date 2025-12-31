"use client";

import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { attendanceData } from "../data/attendanceData";

// Props:
// - teacherMode: if true, checkboxes appear to mark attendance
// - studentId: optional, for student dashboard view
export default function AttendanceTable({ teacherMode = true, studentId }) {
  const [date, setDate] = useState(new Date());
  const [attendance, setAttendance] = useState([]);

  // Load initial data
  useEffect(() => {
    if (studentId) {
      const student = attendanceData.find((s) => s.id === studentId);
      setAttendance(student ? [student] : []);
    } else {
      setAttendance(attendanceData);
    }
  }, [studentId]);

  const formattedDate = date.toISOString().split("T")[0]; // YYYY-MM-DD

  const toggleAttendance = (studentId) => {
    setAttendance((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const newRecords = { ...s.records };
          newRecords[formattedDate] = !newRecords[formattedDate];
          return { ...s, records: newRecords };
        }
        return s;
      })
    );
  };

  const getPercentage = (records) => {
    const total = Object.keys(records).length;
    const present = Object.values(records).filter(Boolean).length;
    return total > 0 ? Math.round((present / total) * 100) : 0;
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold">
        Attendance for {formattedDate}
      </h2>

      {/* Calendar */}
      <Calendar
        value={date}
        onChange={setDate}
        className="border rounded p-2"
      />

      {/* Attendance Table */}
      <table className="w-full border-collapse mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2 text-left">Student Name</th>
            <th className="border p-2">Present</th>
            <th className="border p-2">Absent</th>
            <th className="border p-2">Attendance %</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((student) => {
            const isPresent = student.records[formattedDate] || false;
            const percentage = getPercentage(student.records);
            return (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="border p-2">{student.name}</td>
                <td className="border p-2 text-center">
                  {teacherMode ? (
                    <input
                      type="checkbox"
                      checked={isPresent}
                      onChange={() => toggleAttendance(student.id)}
                    />
                  ) : (
                    isPresent ? "✔️" : ""
                  )}
                </td>
                <td className="border p-2 text-center">
                  {!teacherMode && !isPresent ? "❌" : ""}
                  {teacherMode && !isPresent ? "" : ""}
                </td>
                <td
                  className={`border p-2 text-center font-semibold ${
                    percentage < 75 ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {percentage}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Notification for students below 75% */}
      {!teacherMode &&
        attendance.some((s) => getPercentage(s.records) < 75) && (
          <div className="mt-4 p-2 bg-red-100 text-red-700 rounded">
            ⚠️ Your attendance is below 75%!
          </div>
        )}
    </div>
  );
}
