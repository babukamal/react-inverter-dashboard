import React from "react";
import { PieChart, Pie, Cell } from "recharts";

export default function CurrentSpeedo({ value, max = 100 }) {
  const clamped = Math.max(-max, Math.min(value, max));
  const angle = (clamped / max) * 90;

  const data = [
    { name: "Discharge", value: 50, color: "#ef4444" },
    { name: "Charge", value: 50, color: "#22c55e" },
  ];

  const width = 220;
  const height = 140;
  const cx = width / 2;
  const cy = 90;
  const needleLength = 55;

  return (
    <div className="p-4 rounded-2xl shadow-md bg-white flex flex-col items-center w-full">
      <h3 className="text-sm font-medium mb-2">Current</h3>
      <div className="relative w-full h-[160px] flex justify-center items-start">
        <div
          className="absolute left-1/2 transform -translate-x-1/2 text-center"
          style={{ top: "65%" }}
        >
          <p
            className={`text-lg font-bold ${
              value >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {value} A
          </p>
          <p className="text-xs text-gray-500">
            {value >= 0 ? "Charging" : "Discharging"}
          </p>
        </div>

        <PieChart width={width} height={height}>
          <Pie
            data={data}
            dataKey="value"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            cx={cx}
            cy={cy}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>

          {/* Needle */}
          <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-needleLength}
              stroke="#111"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx={0} cy={0} r={5} fill="#111" />
          </g>
        </PieChart>
      </div>
    </div>
  );
}
