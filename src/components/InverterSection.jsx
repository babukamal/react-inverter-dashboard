import React from "react";
import Card from "./Card";
import GaugeCard from "./GaugeCard";
import { Zap, GaugeCircle } from "lucide-react";

export default function InverterSection({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        title="Inverter Voltage"
        value={`${data.voltage} V`}
        icon={<Zap />}
        color="from-purple-400 to-purple-600"
      />
      <Card
        title="Load Current"
        value={`${data.current} A`}
        icon={<Zap />}
        color="from-orange-400 to-orange-600"
      />
      <GaugeCard
        title="Load %"
        value={data.loadPct}
        icon={<GaugeCircle />}
        color="#f59e0b"
      />
      <Card
        title="Frequency"
        value={`${data.freq} Hz`}
        icon={<Zap />}
        color="from-teal-400 to-teal-600"
      />
    </div>
  );
}
