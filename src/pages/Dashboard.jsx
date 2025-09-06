/* Inverter Dashboard.jsx */

import React, { useEffect, useState } from "react";
import { Battery, Zap, AlertTriangle, Sun, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ------------------ Dashboard ------------------
export default function Dashboard() {
  const [data, setData] = useState({
    battery: { voltage: 52.3, soc: 80, current: -15 },
    inverter: { voltage: 230, current: 4.5, loadPct: 35, freq: 50 },
    grid: { voltage: 229, current: 2.5, pf: 0.95, freq: 50 },
    solar: { voltage: 120, current: 6.2, power: 740, daily: 3.5, total: 1250 },
    alarms: ["No Alarms"],
  });

  const [history, setHistory] = useState([]);

  const [graphParams, setGraphParams] = useState({
    battV: true,
    battI: true,
    soc: true,
    invV: true,
    invI: true,
    solarP: true,
  });

  // Mock updates every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const updated = {
          ...prev,
          battery: {
            voltage: Number((51 + Math.random() * 2).toFixed(1)),
            soc: Math.max(
              0,
              Math.min(
                100,
                Number((prev.battery.soc + (Math.random() - 0.5) * 2).toFixed(0))
              )
            ),
            current: Number((Math.random() * 20 - 10).toFixed(1)),
          },
          inverter: {
            voltage: Number((228 + Math.random() * 4).toFixed(0)),
            current: Number((Math.random() * 6).toFixed(1)),
            loadPct: Number((Math.random() * 100).toFixed(0)),
            freq: Number((50 + Math.random() * 0.2).toFixed(2)),
          },
          grid: {
            voltage: Number((228 + Math.random() * 3).toFixed(0)),
            current: Number((Math.random() * 3).toFixed(1)),
            pf: Number((0.9 + Math.random() * 0.1).toFixed(2)),
            freq: Number((50 + Math.random() * 0.1).toFixed(2)),
          },
          solar: {
            voltage: Number((110 + Math.random() * 20).toFixed(1)),
            current: Number((Math.random() * 10).toFixed(1)),
            power: Number((Math.random() * 1000).toFixed(0)),
            daily: Number((prev.solar.daily + Math.random() * 0.1).toFixed(2)),
            total: Number((prev.solar.total + Math.random() * 0.5).toFixed(1)),
          },
          alarms:
            Math.random() > 0.7
              ? ["Overload Warning", "Battery Low"]
              : ["No Alarms"],
        };

        // Keep history for graph
        setHistory((h) => [
          ...h.slice(-19),
          {
            time: new Date().toLocaleTimeString().split(" ")[0],
            battV: updated.battery.voltage,
            battI: updated.battery.current,
            soc: updated.battery.soc,
            invV: updated.inverter.voltage,
            invI: updated.inverter.current,
            solarP: updated.solar.power,
          },
        ]);

        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleParam = (key) => {
    setGraphParams((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <InfoTile
          title="Inverter"
          fields={[
            ["Voltage", `${data.inverter.voltage} V`],
            ["Load %", `${data.inverter.loadPct}%`],
            ["Current", `${data.inverter.current} A`],
            ["Freq", `${data.inverter.freq} Hz`],
          ]}
          color="from-purple-400 to-purple-600"
        />

        <InfoTile
          title="Grid"
          fields={[
            ["Voltage", `${data.grid.voltage} V`],
            ["Power Factor", data.grid.pf],
            ["Current", `${data.grid.current} A`],
            ["Freq", `${data.grid.freq} Hz`],
          ]}
          color="from-green-400 to-green-600"
        />

        <InfoTile
          title="Solar"
          fields={[
            ["Voltage", `${data.solar.voltage} V`],
            ["Current", `${data.solar.current} A`],
            ["Daily Energy", `${data.solar.daily} kWh`],
            ["Total Energy", `${data.solar.total} kWh`],
          ]}
          color="from-orange-400 to-orange-600"
        />

        <div className="flex items-stretch">
          <AlarmsCard alarms={data.alarms} />
        </div>
      </div>

      {/* Battery Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <SmallCard
          title="Battery Voltage"
          value={data.battery.voltage.toFixed(1)}
          unit="V"
          icon={<Zap />}
        />
        <SmallCard
          title="SOC"
          value={data.battery.soc}
          unit="%"
          icon={<Battery />}
        />
        <SmallCard
          title="Battery Current"
          value={data.battery.current.toFixed(1)}
          unit="A"
          rawValue={data.battery.current}
          icon={<Activity />}
          currentBar
        />
      </div>

      {/* Realtime Graph */}
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <h2 className="text-lg font-bold mb-2">Realtime Data</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            {graphParams.battV && (
              <Line
                type="monotone"
                dataKey="battV"
                stroke="#2563eb"
                name="Battery V"
              />
            )}
            {graphParams.battI && (
              <Line
                type="monotone"
                dataKey="battI"
                stroke="#dc2626"
                name="Battery I"
              />
            )}
            {graphParams.soc && (
              <Line
                type="monotone"
                dataKey="soc"
                stroke="#16a34a"
                name="SOC %"
              />
            )}
            {graphParams.invV && (
              <Line
                type="monotone"
                dataKey="invV"
                stroke="#7c3aed"
                name="Inverter V"
              />
            )}
            {graphParams.invI && (
              <Line
                type="monotone"
                dataKey="invI"
                stroke="#0ea5e9"
                name="Inverter I"
              />
            )}
            {graphParams.solarP && (
              <Line
                type="monotone"
                dataKey="solarP"
                stroke="#f97316"
                name="Solar Power"
              />
            )}
          </LineChart>
        </ResponsiveContainer>

        {/* Inline Graph Parameter Toggles */}
        <div className="mt-4 flex flex-wrap gap-4">
          {[
            { key: "battV", label: "Battery V", color: "#2563eb" },
            { key: "battI", label: "Battery I", color: "#dc2626" },
            { key: "soc", label: "SOC %", color: "#16a34a" },
            { key: "invV", label: "Inverter V", color: "#7c3aed" },
            { key: "invI", label: "Inverter I", color: "#0ea5e9" },
            { key: "solarP", label: "Solar Power", color: "#f97316" },
          ].map((param) => (
            <span
              key={param.key}
              onClick={() => toggleParam(param.key)}
              className={`cursor-pointer font-semibold`}
              style={{ color: graphParams[param.key] ? param.color : "#9ca3af" }}
            >
              {param.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ------------------ Components ------------------
function InfoTile({ title, fields, color }) {
  return (
    <div
      className={`p-4 rounded-2xl shadow-md text-white bg-gradient-to-r ${color}`}
    >
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        {fields.map(([label, value], idx) => (
          <div key={idx} className="flex justify-between">
            <span>{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SmallCard({ title, value, unit, icon, currentBar, rawValue }) {
  // Extract SOC % if this is SOC card
  let soc = null;
  if (title === "SOC") {
    soc = parseInt(value);
  }

  // Set color thresholds for SOC
  let barColor = "bg-green-500";
  if (soc !== null) {
    if (soc < 20) barColor = "bg-red-500";
    else if (soc < 50) barColor = "bg-yellow-500";
  }

  return (
    <div className="p-4 rounded-2xl shadow-md bg-white">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium">{title}</h3>
        {icon}
      </div>
      <p className="text-xl font-bold">
        {value} {unit}
      </p>

      {/* SOC Progress Bar */}
      {soc !== null && (
        <div className="w-full h-3 bg-gray-200 rounded-full mt-2 overflow-hidden">
          <div
            className={`h-3 ${barColor} transition-all duration-500`}
            style={{ width: `${soc}%` }}
          />
        </div>
      )}

      {/* Battery Current Progress Bar */}
      {currentBar && (
        <div className="relative w-full h-4 bg-gray-200 rounded-full mt-2 flex overflow-hidden">
          {/* left half red */}
          <div className="w-1/2 h-full bg-red-500"></div>
          {/* right half green */}
          <div className="w-1/2 h-full bg-green-500"></div>

          {/* Movable ball */}
          <div
            className="absolute top-1/2 w-3.5 h-3.5 bg-white rounded-full transform -translate-y-1/2 z-10 transition-all duration-500 shadow-md"
            style={{
              left: `${50 + (Math.max(-20, Math.min(20, rawValue)) / 20) * 50}%`,
              marginLeft: "-7px", // adjust for smaller size
            }}
          />
        </div>
      )}
    </div>
  );
}

function AlarmsCard({ alarms }) {
  const duplicated = [...alarms, ...alarms];
  return (
    <div className="p-4 rounded-2xl shadow-md text-white bg-gradient-to-r from-red-400 to-red-600 w-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium">Alarms</h3>
        <AlertTriangle />
      </div>
      <div className="overflow-hidden h-28 relative">
        <ul
          className="animate-scroll flex flex-col"
          style={{ animationDuration: `${alarms.length * 4}s` }}
        >
          {duplicated.map((a, idx) => (
            <li key={idx} className="flex items-center mb-1 text-white">
              <span className="inline-block w-3 h-3 rounded-full bg-yellow-300 mr-2"></span>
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
