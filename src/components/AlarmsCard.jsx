import React from "react";
import { AlertTriangle } from "lucide-react";

export default function AlarmsCard({ alarms }) {
  if (!alarms || alarms.length === 0) {
    return (
      <div className="p-4 rounded-2xl shadow-md text-white bg-gradient-to-r from-gray-200 to-gray-300">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium">Alarms</h3>
          <AlertTriangle />
        </div>
        <p className="text-white text-sm">No Active Alarms</p>
      </div>
    );
  }

  const duplicatedAlarms = [...alarms, ...alarms];

  return (
    <div className="p-4 rounded-2xl shadow-md text-white bg-gradient-to-r from-red-400 to-red-600">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium">Alarms</h3>
        <AlertTriangle />
      </div>

      <div className="overflow-hidden max-h-40 relative">
        <ul
          className="animate-scroll flex flex-col"
          style={{ animationDuration: `${Math.max(alarms.length * 2, 10)}s` }}
        >
          {duplicatedAlarms.map((a, idx) => (
            <li key={idx} className="flex items-center mb-1 text-white">
              <span className="inline-block w-3 h-3 rounded-full mr-2 bg-red-600"></span>
              <span className="truncate">{a}</span>
            </li>
          ))}
        </ul>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          .animate-scroll {
            animation-name: scroll;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }
        `}
      </style>
    </div>
  );
}
