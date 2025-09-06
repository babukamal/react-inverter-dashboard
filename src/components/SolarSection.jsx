import React from "react";
import Card from "./Card";
import { Zap } from "lucide-react";

export default function SolarSection({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <Card
        title="Solar Voltage"
        value={`${data.voltage} V`}
        icon={<Zap />}
        color="from-yellow-400 to-yellow-600"
      />
      <Card
        title="Solar Current"
        value={`${data.current} A`}
        icon={<Zap />}
        color="from-orange-400 to-orange-600"
      />
      <Card
        title="Solar Power"
        value={`${data.power} kW`}
        icon={<Zap />}
        color="from-red-400 to-red-600"
      />
      <Card
        title="Daily Energy"
        value={`${data.dailyKwh} kWh`}
        icon={<Zap />}
        color="from-teal-400 to-teal-600"
      />
      <Card
        title="Total Energy"
        value={`${data.totalKwh} kWh`}
        icon={<Zap />}
        color="from-blue-400 to-blue-600"
      />
    </div>
  );
}
