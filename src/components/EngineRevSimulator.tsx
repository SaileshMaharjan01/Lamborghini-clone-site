import React, { useState, useEffect } from "react";
import { engineSynth } from "../audio";
import { Power, Flame, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

interface EngineRevSimulatorProps {
  modelId: string;
  modelName: string;
}

export default function EngineRevSimulator({ modelId, modelName }: EngineRevSimulatorProps) {
  const [isStarted, setIsStarted] = useState(false);
  const [rpm, setRpm] = useState(1000);
  const [isFlippedOpen, setIsFlippedOpen] = useState(false);
  const [isThrottling, setIsThrottling] = useState(false);

  // Auto shut down engine if model shifts
  useEffect(() => {
    if (isStarted) {
      engineSynth.stopEngine();
      setIsStarted(false);
      setRpm(1000);
    }
  }, [modelId]);

  const handleStartStop = async () => {
    if (!isStarted) {
      await engineSynth.startEngine(modelId);
      setIsStarted(true);
      setRpm(1000);
    } else {
      engineSynth.stopEngine();
      setIsStarted(false);
      setRpm(1000);
    }
  };

  const startThrottle = () => {
    if (!isStarted) return;
    setIsThrottling(true);
    const maxRpm = modelId === "temerario" ? 10000 : modelId === "revuelto" ? 9500 : 7200;
    
    // Smoothly animate state RPM up
    engineSynth.revTo(maxRpm, 0.25);
    let current = rpm;
    const interval = setInterval(() => {
      current += 600;
      if (current >= maxRpm) {
        current = maxRpm;
        clearInterval(interval);
      }
      setRpm(current);
    }, 20);
  };

  const endThrottle = () => {
    if (!isStarted) return;
    setIsThrottling(false);
    
    // Drop RPM back down with potential backfire trigger
    engineSynth.revMax(modelId);
    let current = rpm;
    const interval = setInterval(() => {
      current -= 500;
      if (current <= 1000) {
        current = 1000;
        clearInterval(interval);
      }
      setRpm(current);
    }, 20);
  };

  const maxRpmLimit = modelId === "temerario" ? 10000 : modelId === "revuelto" ? 9500 : 7200;
  const rpmRatio = (rpm / maxRpmLimit) * 100;

  return (
    <div className="bg-[#181818] border border-white/5 p-6 md:p-8 text-white select-none">
      
      {/* Header section */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center space-x-2">
          <Flame className="w-4 h-4 text-[#FFC000]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#7D7D7D]">
            HYBRID EXHAUST SOUND ACOUSTIC LABORATORY
          </span>
        </div>
        <span className="text-[10px] font-mono text-[#7D7D7D]">
          BASS RESONATORS DISPATCHED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* RPM Instrument Tacho Graphic */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-baseline font-mono text-xs text-[#7D7D7D]">
            <span>ENGINE RPM METRIC</span>
            <span className={isThrottling ? "text-red-500 animate-pulse font-bold" : "text-[#FFC000]"}>
              {rpm.toLocaleString()} / {maxRpmLimit.toLocaleString()} RPM
            </span>
          </div>

          {/* Graphical RPM Bar */}
          <div className="w-full bg-black/50 border border-white/5 h-16 relative flex items-end p-1">
            {/* Visual Redline Ticks */}
            <div className="absolute inset-x-0 inset-y-0 opacity-20 flex justify-between px-2 text-[10px] items-center pointer-events-none text-white font-mono uppercase">
              <span>0k</span>
              <span>2k</span>
              <span>4k</span>
              <span>6k</span>
              <span className="text-red-500">8k</span>
              <span className="text-red-500 font-bold">REDLINE</span>
            </div>

            {/* Simulated segment bar */}
            <div className="flex w-full h-8 space-x-[2px] z-10">
              {Array.from({ length: 45 }).map((_, idx) => {
                const targetRatio = (idx / 45) * 100;
                const isActivated = rpmRatio >= targetRatio;
                const isRedlineIdx = idx >= 35;
                
                return (
                  <div
                    key={idx}
                    className={`flex-1 h-full transition-all ${
                      isActivated 
                        ? isRedlineIdx 
                          ? "bg-red-500 shadow-lg shadow-red-500/50" 
                          : "bg-[#FFC000]" 
                        : "bg-white/5"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-[#7D7D7D]">
            <AlertCircle className="w-4 h-4 text-[#FFC000]" />
            <span>
              {isStarted 
                ? "Bypass exhaust valves are set to OPEN. Tap and Hold THROTTLE to load cylinders." 
                : "Acoustic laboratory is offline. Elevate the fighter-jet guard to fire cylinders."}
            </span>
          </div>
        </div>

        {/* Lamborghini Fighter Jet Flip Starter Ignition Switch */}
        <div className="lg:col-span-5 flex flex-col md:flex-row items-center justify-around bg-black/40 border border-white/5 p-4 md:p-6 space-y-4 md:space-y-0">
          
          {/* Flip Start Widget */}
          <div className="flex flex-col items-center space-y-2">
            <span className="text-[9px] font-mono uppercase text-[#7D7D7D]">FIRE CYLINDERS</span>
            
            <div className="relative w-18 h-24 flex flex-col items-center justify-center">
              {/* The Flip Guard Plate */}
              <motion.div
                onClick={() => setIsFlippedOpen(!isFlippedOpen)}
                animate={{ rotateX: isFlippedOpen ? -120 : 0 }}
                style={{ originY: "top" }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 h-10 bg-[#FF0000] border border-red-700 shadow-md flex items-center justify-center cursor-pointer z-30 select-none text-white text-[9px] font-bold font-mono tracking-widest leading-none pb-0.5"
              >
                LIFT GUARD
              </motion.div>

              {/* Underlying Black Backplate */}
              <div className="w-16 h-18 bg-[#111111] border border-white/10 flex flex-col items-center justify-center relative shadow-inner">
                <button
                  onClick={handleStartStop}
                  disabled={!isFlippedOpen}
                  className={`w-12 h-12 border-none rounded-full flex items-center justify-center cursor-pointer transition-all ${
                    !isFlippedOpen
                      ? "bg-[#333333] opacity-40"
                      : isStarted
                      ? "bg-red-600 animate-pulse hover:bg-red-700"
                      : "bg-[#FF0000] hover:bg-red-600"
                  }`}
                  style={{ borderRadius: "0px" }} // Lamborghini 0 radius rule override on buttons, wait - the starter is a round button, but we must stick to Lamborghini's sharp angular aesthetics wherever. Let's make it a sharp square!
                >
                  <Power className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            <span className="text-[10px] font-mono text-[#FFC000] uppercase pt-1">
              {isStarted ? "ENG RUNNING" : "ENG OFF"}
            </span>
          </div>

          {/* Pitch Throttle Pedal / Button */}
          <div className="flex flex-col items-center space-y-2 w-full md:w-auto">
            <span className="text-[9px] font-mono uppercase text-[#7D7D7D]">THROTTLE HARMONIZER</span>
            <button
              onMouseDown={startThrottle}
              onMouseUp={endThrottle}
              onMouseLeave={endThrottle}
              onTouchStart={startThrottle}
              onTouchEnd={endThrottle}
              disabled={!isStarted}
              className={`w-full md:w-32 py-5 text-center text-[13px] font-mono uppercase border transition-all truncate rounded-none select-none cursor-pointer ${
                isStarted
                  ? isThrottling
                    ? "bg-[#FFC000] text-black border-[#FFC000] scale-95"
                    : "bg-transparent text-white border-[#FFC000]/60 hover:bg-[#FFC000] hover:text-black hover:border-[#FFC000]"
                  : "bg-transparent text-[#494949] border-[#222222] cursor-not-allowed"
              }`}
            >
              {isThrottling ? "ROARING" : "REV EXHAUST"}
            </button>
            <span className="text-[9px] font-mono text-[#7D7D7D]">HOLD OR PRESS TO REV</span>
          </div>

        </div>

      </div>

    </div>
  );
}
