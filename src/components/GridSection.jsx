import React from "react";
import Card from "./Card";
import { Zap } from "lucide-react";

export default function GridSection({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        title="Grid Voltage"
        value={`${data.voltage} V`}
        icon={<Zap />}
        color="from-green-400 to-green-600"
      />
      <Card
        title="Grid Current"
        value={`${data.current} A`}
        icon={<Zap />}
        color="from-blue-400 to-blue-600"
      />
      <Card
        title="Power Factor"
        value={data.pf.toFixed(2)}
        icon={<Zap />}
        color="from-indigo-400 to-indigo-600"
      />
      <Card
        title="Grid Frequency"
        value={`${data.freq} Hz`}
        icon={<Zap />}
        color="from-pink-400 to-pink-600"
      />
    </div>
  );
}
