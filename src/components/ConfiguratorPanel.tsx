import React, { useState } from "react";
import { VehicleModel, ExteriorColor, WheelOption, InteriorOption } from "../types";
import { Check, ClipboardList, PenTool, Flame, ArrowRight } from "lucide-react";

interface ConfiguratorPanelProps {
  model: VehicleModel;
  selectedColor: ExteriorColor;
  onSelectColor: (color: ExteriorColor) => void;
  selectedWheel: WheelOption;
  onSelectWheel: (wheel: WheelOption) => void;
  selectedInterior: InteriorOption;
  onSelectInterior: (interior: InteriorOption) => void;
  onSaveConfig: (ownerName: string, totalPrice: string) => void;
}

export default function ConfiguratorPanel({
  model,
  selectedColor,
  onSelectColor,
  selectedWheel,
  onSelectWheel,
  selectedInterior,
  onSelectInterior,
  onSaveConfig
}: ConfiguratorPanelProps) {
  const [ownerName, setOwnerName] = useState("");
  const [showGarageConfirm, setShowGarageConfirm] = useState(false);

  // Parsing base price and option premium prices for a real-time summary calculation
  const parseCost = (costStr: string): number => {
    if (costStr.toLowerCase().includes("included")) return 0;
    return parseInt(costStr.replace(/[^0-9]/g, "")) || 0;
  };

  const basePriceNum = parseCost(model.basePrice);
  const colorPriceNum = parseCost(selectedColor.price);
  const wheelPriceNum = parseCost(selectedWheel.price);
  const totalCost = basePriceNum + colorPriceNum + wheelPriceNum;

  const formattedTotalCost = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(totalCost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim()) return;
    onSaveConfig(ownerName, formattedTotalCost);
    setOwnerName("");
    setShowGarageConfirm(true);
    setTimeout(() => {
      setShowGarageConfirm(false);
    }, 4000);
  };

  return (
    <div id="lambo-configurator-container" className="bg-[#202020] border-l border-white/5 p-6 md:p-8 text-white flex flex-col justify-between h-full space-y-8 select-none">
      
      {/* Container Header */}
      <div>
        <div className="flex items-center space-x-2 text-[#FFC000] mb-2">
          <PenTool className="w-4 h-4" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em]">OFFICIAL AD PERSONAM CUSTOMIZATION</span>
        </div>
        <h2 className="font-display text-2xl font-normal uppercase leading-tight tracking-tight m-0 text-white">
          Configure Your {model.name}
        </h2>
        <p className="text-[12px] text-[#7D7D7D] leading-relaxed mt-2 m-0">
          The Lamborghini Ad Personam program empowers you to tailor every aerodynamic, tactile feature to build an absolutely unique expression.
        </p>
      </div>

      {/* STEP 1: Exterior Paints (Sharp Square Matrix) */}
      <div id="paint-customizer-selection" className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-[11px] font-mono text-[#7D7D7D] uppercase tracking-widest">01. AD PERSONAM EXTERIOR PAINT</span>
          <span className="text-[11px] font-mono text-[#FFC000]">{selectedColor.price}</span>
        </div>
        <div className="text-[13px] font-mono uppercase text-white font-medium">
          {selectedColor.name}
        </div>
        <div className="grid grid-cols-5 gap-3 pt-1">
          {model.colors.map((color) => {
            const isActive = color.id === selectedColor.id;
            return (
              <button
                key={color.id}
                onClick={() => onSelectColor(color)}
                className={`w-full aspect-square border-none relative pointer cursor-pointer transition-all duration-300 ${isActive ? "ring-2 ring-offset-2 ring-offset-black ring-[#FFC000]" : "hover:scale-105"}`}
                style={{ backgroundColor: color.hex }}
                title={`${color.name} (${color.price})`}
              >
                {isActive && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                    <Check className="w-5 h-5 text-[#FFC000]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 2: Wheels Option */}
      <div id="wheel-customizer-selection" className="space-y-3">
        <span className="text-[11px] font-mono text-[#7D7D7D] uppercase tracking-widest block">
          02. AERODYNAMIC FORGED RIMS
        </span>
        <div className="flex flex-col space-y-3">
          {model.wheels.map((wheel) => {
            const isActive = wheel.id === selectedWheel.id;
            return (
              <div
                key={wheel.id}
                onClick={() => onSelectWheel(wheel)}
                className={`p-3 md:p-4 border cursor-pointer flex justify-between items-center transition-all ${
                  isActive
                    ? "bg-[#FFC000]/10 border-[#FFC000]"
                    : "bg-black/30 border-white/5 hover:bg-black/50"
                }`}
              >
                <div className="flex flex-col space-y-0.5">
                  <span className="text-[12px] font-mono text-[#7D7D7D] uppercase">
                    {wheel.type}
                  </span>
                  <span className="text-[13px] uppercase font-normal text-white">
                    {wheel.name}
                  </span>
                  <span className="text-[11px] text-[#7D7D7D]">
                    Finish: {wheel.finish}
                  </span>
                </div>
                <span className="text-[12px] font-mono text-[#FFCE3E]">
                  {wheel.price}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 3: Interior Selection */}
      <div id="interior-customizer-selection" className="space-y-3">
        <span className="text-[11px] font-mono text-[#7D7D7D] uppercase tracking-widest block">
          03. INTERIOR MATRICES & SPORTIVO COCKPIT
        </span>
        <div className="flex flex-col space-y-3">
          {model.interiors.map((interior) => {
            const isActive = interior.id === selectedInterior.id;
            return (
              <div
                key={interior.id}
                onClick={() => onSelectInterior(interior)}
                className={`p-3 md:p-4 border cursor-pointer flex justify-between items-center transition-all ${
                  isActive
                    ? "bg-[#FFC000]/10 border-[#FFC000]"
                    : "bg-black/30 border-white/5 hover:bg-black/50"
                }`}
              >
                <div className="flex flex-col space-y-0.5">
                  <span className="text-[12px] font-mono text-[#7D7D7D] uppercase">
                    {interior.material}
                  </span>
                  <span className="text-[13px] uppercase font-normal text-white">
                    {interior.name}
                  </span>
                  <span className="text-[11px] text-[#7D7D7D]">
                    Palette: {interior.color}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 4: Live Price Summary & Registry Form */}
      <div className="pt-6 border-t border-white/10 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] text-[#7D7D7D] font-mono uppercase">ESTIMATED EX-WORK COST</span>
            <span className="text-[11px] text-[#FFC000] font-mono uppercase">COUPÉ BASE PRICE + DESIGN OPTS</span>
          </div>
          <span className="font-display text-2xl font-normal text-white tracking-tight">
            {formattedTotalCost}
          </span>
        </div>

        {/* Saved garage register component */}
        <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
          <label className="text-[10px] text-[#7D7D7D] uppercase tracking-wider block font-mono">
            Enter Owner Name for Registry Certificate
          </label>
          <div className="flex">
            <input
              type="text"
              required
              placeholder="e.g. S. MAHARJAN"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value.toUpperCase())}
              className="bg-black/50 border border-white/10 text-white font-mono uppercase text-[12px] px-3 py-3 focus:outline-none focus:border-[#FFC000] flex-1 rounded-none placeholder-[#494949]"
            />
            <button
              type="submit"
              className="bg-[#FFC000] text-black font-semibold text-[13px] uppercase px-5 py-3 hover:bg-[#917300] transition-colors rounded-none border-none cursor-pointer flex items-center shrink-0"
            >
              Order <ArrowRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>
        </form>

        {/* Confirmation banner */}
        {showGarageConfirm && (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono uppercase tracking-wider flex items-center space-x-2">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>CERTIFICATE REGISTERED IN THE DIGITAL GARAGE!</span>
          </div>
        )}
      </div>

    </div>
  );
}
