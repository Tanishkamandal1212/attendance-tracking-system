"use client";

import Image from "next/image";

const CountChart = ({ boys = 0, girls = 0 }) => {
  const total = boys + girls;
  const boysPercent = total ? Math.round((boys / total) * 100) : 0;
  const girlsPercent = total ? Math.round((girls / total) * 100) : 0;

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Circular Chart */}
      <div className="relative w-40 h-40">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(
              #C3EBFA 0% ${boysPercent}%,
              #FAE27C ${boysPercent}% ${boysPercent + girlsPercent}%
            )`,
          }}
        />

        {/* Inner Circle */}
        <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
          <Image src="/maleFemale.png" alt="Gender" width={40} height={40} />
        </div>
      </div>

      {/* Legends */}
      <div className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-[#C3EBFA] rounded-full"></span>
          <span>Boys ({boys})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-[#FAE27C] rounded-full"></span>
          <span>Girls ({girls})</span>
        </div>
      </div>
    </div>
  );
};

export default CountChart;
