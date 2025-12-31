"use client";

import BigCalendar from "./BigCalender";

const BigCalendarContainer = () => {
  // Static schedule data (replace with API later if needed)
  const schedule = [
    {
      title: "Math",
      start: new Date(2025, 0, 6, 9, 0),
      end: new Date(2025, 0, 6, 10, 0),
    },
    {
      title: "Physics",
      start: new Date(2025, 0, 6, 10, 30),
      end: new Date(2025, 0, 6, 11, 30),
    },
    {
      title: "Chemistry",
      start: new Date(2025, 0, 7, 9, 0),
      end: new Date(2025, 0, 7, 10, 0),
    },
    {
      title: "Computer Science",
      start: new Date(2025, 0, 8, 11, 0),
      end: new Date(2025, 0, 8, 12, 0),
    },
  ];

  return (
    <div className="w-full">
      <BigCalendar data={schedule} />
    </div>
  );
};

export default BigCalendarContainer;
