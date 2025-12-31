"use client";

import Image from "next/image";
import CountChart from "./CountChart";

const CountChartContainer = () => {
  // 🔹 Static / API / props based data (replace later if needed)
  const boys = 120;
  const girls = 80;

  const total = boys + girls;

  return (
    <div className="bg-white rounded-xl w-full h-full p-4 flex flex-col gap-6">
      {/* TITLE */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">Students</h1>
        <Image src="/moreDark.png" alt="More" width={20} height={20} />
      </div>

      {/* CHART */}
      <CountChart boys={boys} girls={girls} />

      {/* BOTTOM STATS */}
      <div className="flex justify-center gap-16">
        {/* Boys */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-5 h-5 bg-[#C3EBFA] rounded-full" />
          <h1 className="font-bold">{boys}</h1>
          <h2 className="text-xs text-gray-400">
            Boys ({Math.round((boys / total) * 100)}%)
          </h2>
        </div>

        {/* Girls */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-5 h-5 bg-[#FAE27C] rounded-full" />
          <h1 className="font-bold">{girls}</h1>
          <h2 className="text-xs text-gray-400">
            Girls ({Math.round((girls / total) * 100)}%)
          </h2>
        </div>
      </div>
    </div>
  );
};

export default CountChartContainer;
