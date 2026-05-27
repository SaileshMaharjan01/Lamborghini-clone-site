import React from "react";
import { VehicleSpec } from "../types";
import { motion } from "motion/react";
import { Activity, Gauge, Battery, Eye, Wind, Cpu } from "lucide-react";

interface TechStatsProps {
  specs: VehicleSpec;
  modelName: string;
}

export default function TechStats({ specs, modelName }: TechStatsProps) {
  // Parsing acceleration and power ratios for numeric graphics
  const powerNum = parseInt(specs.power) || 920;
  const maxModelPower = 1100;
  const powerPercent = (powerNum / maxModelPower) * 100;

  const accelNum = parseFloat(specs.acceleration) || 2.5;
  const accelPercent = ((4.0 - accelNum) / (4.0 - 2.0)) * 100; // Lower is better

  const speedNum = parseInt(specs.topSpeed) || 350;
  const speedPercent = (speedNum / 400) * 100;

  const co2Num = parseInt(specs.emissions) || 285;
  const co2Percent = (1 - (co2Num - 200) / 150) * 100; // Lower co2 is styled higher status

  return (
    <div id="tech-telemetry-panel" className="bg-[#181818] border border-white/5 p-6 md:p-8 text-white relative overflow-hidden">
      {/* Absolute Decorative Angular Lines */}
      <div className="absolute top-0 right-0 w-24 h-[1px] bg-[#FFC000]/60"></div>
      <div className="absolute top-0 right-0 h-24 w-[1px] bg-[#FFC000]/60"></div>

      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-[#FFC000] animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#7D7D7D]">
            REAL-TIME POWER SYSTEM TELEMETRY
          </span>
        </div>
        <span className="text-[10px] font-mono text-[#FFC000] px-2 py-0.5 border border-[#FFC000]/30 uppercase bg-[#FFC000]/5">
          {modelName} ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1: Power output */}
        <div id="power-spec-gauge" className="flex flex-col space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-[10px] text-[#7D7D7D] font-mono uppercase tracking-widest">HP / CV OUTPUT</span>
            <span className="text-[11px] font-mono text-[#FFC000]">{specs.power}</span>
          </div>
          <h3 className="font-display text-3xl font-normal leading-none uppercase m-0 flex items-center">
            <Cpu className="w-5 h-5 text-white/40 mr-2 flex-shrink-0" />
            {specs.power}
          </h3>
          <div className="w-full h-[3px] bg-white/10 relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${powerPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-[#FFC000]"
            />
          </div>
          <span className="text-[10px] text-[#494949] font-mono uppercase">
            {specs.engine}
          </span>
        </div>

        {/* Metric 2: 0-100 Acceleration */}
        <div id="accel-spec-gauge" className="flex flex-col space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-[10px] text-[#7D7D7D] font-mono uppercase tracking-widest">0-100 KM/H</span>
            <span className="text-[11px] font-mono text-white">{specs.acceleration}</span>
          </div>
          <h3 className="font-display text-3xl font-normal leading-none uppercase m-0 flex items-center">
            <Gauge className="w-5 h-5 text-white/40 mr-2 flex-shrink-0" />
            {specs.acceleration}
          </h3>
          <div className="w-full h-[3px] bg-white/10 relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${accelPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-white"
            />
          </div>
          <span className="text-[10px] text-[#494949] font-mono uppercase">
            Extreme Launch Torque
          </span>
        </div>

        {/* Metric 3: Top speed */}
        <div id="speed-spec-gauge" className="flex flex-col space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-[10px] text-[#7D7D7D] font-mono uppercase tracking-widest">TOP SPEED</span>
            <span className="text-[11px] font-mono text-[#FFC000]">{specs.topSpeed}</span>
          </div>
          <h3 className="font-display text-3xl font-normal leading-none uppercase m-0 flex items-center">
            <Wind className="w-5 h-5 text-white/40 mr-2 flex-shrink-0" />
            {specs.topSpeed}
          </h3>
          <div className="w-full h-[3px] bg-white/10 relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${speedPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-[#FFC000]"
            />
          </div>
          <span className="text-[10px] text-[#494949] font-mono uppercase">
            Aerodynamic Terminal Peak
          </span>
        </div>

        {/* Metric 4: Battery & Emissions */}
        <div id="eco-spec-gauge" className="flex flex-col space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-[10px] text-[#7D7D7D] font-mono uppercase tracking-widest">BATTERY & EMISSION</span>
            <span className="text-[11px] font-mono text-[#29ABE2]">HP HYBRID</span>
          </div>
          <h3 className="font-display text-3xl font-normal leading-none uppercase m-0 flex items-center">
            <Battery className="w-5 h-5 text-[#29ABE2] mr-2 flex-shrink-0" />
            {specs.batteryCapacity}
          </h3>
          <div className="w-full h-[3px] bg-white/10 relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${co2Percent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-[#29ABE2]"
            />
          </div>
          <span className="text-[10px] text-[#494949] font-mono uppercase">
            {specs.emissions} CO₂ • {specs.transmission}
          </span>
        </div>
      </div>

      {/* Auxiliary Performance Indicators Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 text-[11px]">
        <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5">
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-white/50" />
            <span className="text-[#7D7D7D] uppercase tracking-wider">Active Aero Downforce:</span>
          </div>
          <span className="font-mono text-white font-normal uppercase">
            {modelName === "URUS SE" ? "High Downforce SUV Active" : "120% Increase vs Gen 1"}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5">
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-white/50" />
            <span className="text-[#7D7D7D] uppercase tracking-wider">Exhaust Acoustic Valve:</span>
          </div>
          <span className="font-mono text-[#FFC000] uppercase font-normal">
            {modelName === "URUS SE" ? "Performance Low Growl" : "High-Rev ByPass Screamer"}
          </span>
        </div>
      </div>
    </div>
  );
}
