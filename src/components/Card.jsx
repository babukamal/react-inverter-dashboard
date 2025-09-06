import React from "react";

export default function Card({ title, value, icon, color }) {
  return (
    <div
      className={`p-4 rounded-2xl shadow-md text-white bg-gradient-to-r ${color}`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium">{title}</h3>
        {icon}
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
