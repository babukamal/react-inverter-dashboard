import React from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export default function GaugeCard({ title, value, icon, color }) {
  const chartData = [{ name: title, value, fill: color }];
  return (
    <div className="p-4 rounded-2xl shadow-md text-gray-700 bg-white flex flex-col items-center">
      <div className="flex items-center justify-between w-full mb-2">
        <h3 className="text-sm font-medium">{title}</h3>
        {icon}
      </div>
      <RadialBarChart
        width={120}
        height={120}
        cx="50%"
        cy="50%"
        innerRadius="70%"
        outerRadius="100%"
        barSize={12}
        data={chartData}
        startAngle={180}
        endAngle={-180}
      >
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        <RadialBar background clockWise dataKey="value" />
      </RadialBarChart>
      <p className="text-lg font-bold">{value}%</p>
    </div>
  );
}
