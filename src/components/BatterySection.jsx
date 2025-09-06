import React from "react";
import Card from "./Card";
import GaugeCard from "./GaugeCard";
import CurrentSpeedo from "./CurrentSpeedo";
import AlarmsCard from "./AlarmsCard";
import { Zap, Battery } from "lucide-react";

export default function BatterySection({ data, alarms }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        title="Battery Voltage"
        value={`${data.voltage} V`}
        icon={<Zap />}
        color="from-blue-400 to-blue-600"
      />
      <GaugeCard title="SoC" value={data.soc} icon={<Battery />} color="#22c55e" />
      <CurrentSpeedo value={data.current} max={200} />
      <AlarmsCard alarms={alarms} />
    </div>
  );
}
