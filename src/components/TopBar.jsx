import React from "react";
import { useNavigate } from "react-router-dom";
import { Clock } from "lucide-react";

export default function TopBar({ lastUpdated, handleLogout }) {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Inverter Dashboard</h1>
        {lastUpdated && (
          <div className="flex items-center text-gray-500 text-sm mt-1">
            <Clock className="w-4 h-4 mr-1" /> Last updated: {lastUpdated}
          </div>
        )}
      </div>

      <div className="flex gap-2 items-center">
        <button
          onClick={() => navigate("/history")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          History
        </button>
        <button
          onClick={() => navigate("/debug")}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Debug
        </button>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
