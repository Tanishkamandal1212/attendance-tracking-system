"use client";

const AttendanceChart = ({ data }) => {
  return (
    <div className="w-full space-y-4">
      {data.map((item, index) => {
        const total = item.present + item.absent;
        const presentPercent = (item.present / total) * 100;
        const absentPercent = (item.absent / total) * 100;

        return (
          <div key={index} className="space-y-1">
            {/* Label */}
            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>{item.name}</span>
              <span>
                {item.present} Present / {item.absent} Absent
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-yellow-300"
                style={{ width: `${presentPercent}%` }}
              />
              <div
                className="h-full bg-sky-300"
                style={{ width: `${absentPercent}%` }}
              />
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="flex gap-4 text-sm text-gray-500 mt-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-yellow-300 rounded-full"></span>
          Present
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-sky-300 rounded-full"></span>
          Absent
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;
