"use client";

import Image from "next/image";
import AttendanceChart from "./AttendanceChart";

const AttendanceChartContainer = () => {
  // Weekly attendance demo data (replace with API later if needed)
  const data = [
    { name: "Mon", present: 26, absent: 4 },
    { name: "Tue", present: 24, absent: 6 },
    { name: "Wed", present: 27, absent: 3 },
    { name: "Thu", present: 25, absent: 5 },
    { name: "Fri", present: 28, absent: 2 },
  ];

  return (
    <div className="bg-white rounded-lg p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-lg font-semibold">Attendance</h1>
        <Image src="/moreDark.png" alt="menu" width={20} height={20} />
      </div>

      <AttendanceChart data={data} />
    </div>
  );
};

export default AttendanceChartContainer;
