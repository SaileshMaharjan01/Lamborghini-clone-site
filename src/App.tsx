import { Pause, Play, Shield } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import ActiveGarage from "./components/ActiveGarage";
import ConfiguratorPanel from "./components/ConfiguratorPanel";
import EngineRevSimulator from "./components/EngineRevSimulator";
import Navbar from "./components/Navbar";
import TechStats from "./components/TechStats";
import { VEHICLES } from "./data";
import {
  ExteriorColor,
  InteriorOption,
  SavedConfiguration,
  VehicleModel,
  WheelOption,
} from "./types";

export default function App() {
  // Available models from dataset
  const [activeModel, setActiveModel] = useState<VehicleModel>(VEHICLES[0]);

  // Current selections
  const [selectedColor, setSelectedColor] = useState<ExteriorColor>(
    VEHICLES[0].colors[0],
  );
  const [selectedWheel, setSelectedWheel] = useState<WheelOption>(
    VEHICLES[0].wheels[0],
  );
  const [selectedInterior, setSelectedInterior] = useState<InteriorOption>(
    VEHICLES[0].interiors[0],
  );

  // Garage states
  const [garageConfigs, setGarageConfigs] = useState<SavedConfiguration[]>([]);
  const [isGarageOpen, setIsGarageOpen] = useState(false);

  // Auto rotation indicator for models slide sequence
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [rotationProgress, setRotationProgress] = useState(35); // simulated initial progress percentage

  // Sync color & wheel options to selected model changes
  useEffect(() => {
    setSelectedColor(activeModel.colors[0]);
    setSelectedWheel(activeModel.wheels[0]);
    setSelectedInterior(activeModel.interiors[0]);
  }, [activeModel]);

  // Read configurations from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lambo_digital_garage");
      if (saved) {
        setGarageConfigs(JSON.parse(saved));
      }
    } catch (err) {
      console.warn("Could not read local garage configurations: ", err);
    }
  }, []);

  // Set rotation progress timer simulation
  useEffect(() => {
    let interval: any;
    if (isAutoRotating) {
      interval = setInterval(() => {
        setRotationProgress((prev) => {
          if (prev >= 100) {
            // cycle to next model
            const currIdx = VEHICLES.findIndex((v) => v.id === activeModel.id);
            const nextIdx = (currIdx + 1) % VEHICLES.length;
            setActiveModel(VEHICLES[nextIdx]);
            return 0;
          }
          return prev + 1;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isAutoRotating, activeModel]);

  // Handler to register a new build configuration
  const handleSaveConfig = (ownerName: string, totalPrice: string) => {
    const newConfig: SavedConfiguration = {
      id: `config_${Date.now()}`,
      modelId: activeModel.id,
      modelName: activeModel.name,
      color: selectedColor,
      wheel: selectedWheel,
      interior: selectedInterior,
      timestamp: new Date().toISOString(),
      totalPrice,
      ownerName: ownerName.toUpperCase(),
    };

    const updated = [...garageConfigs, newConfig];
    setGarageConfigs(updated);
    try {
      localStorage.setItem("lambo_digital_garage", JSON.stringify(updated));
    } catch (err) {
      console.warn("Could not write to local storage garage: ", err);
    }
  };

  // Handler to load a pre-saved configuration from the garage drawer
  const handleLoadConfig = (config: SavedConfiguration) => {
    const parentModel = VEHICLES.find((v) => v.id === config.modelId);
    if (parentModel) {
      setActiveModel(parentModel);
      // Wait minor latency for effect
      setTimeout(() => {
        setSelectedColor(config.color);
        setSelectedWheel(config.wheel);
        setSelectedInterior(config.interior);
      }, 50);
    }
    setIsGarageOpen(false);
  };

  // Handler to delete a registered configuration
  const handleDeleteConfig = (id: string) => {
    const updated = garageConfigs.filter((c) => c.id !== id);
    setGarageConfigs(updated);
    try {
      localStorage.setItem("lambo_digital_garage", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectModel = (id: string) => {
    const model = VEHICLES.find((v) => v.id === id);
    if (model) {
      setActiveModel(model);
      setIsAutoRotating(false); // suspend carousel on manual user model selection
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#000000] text-[#FFFFFF] select-none font-sans overflow-hidden py-1">
      {/* Dynamic Background Atmospheric Spotlight Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,192,0,0.06),transparent_60%)] pointer-events-none z-0"></div>

      {/* Structured Floating Navigation bar */}
      <Navbar
        garageCount={garageConfigs.length}
        onOpenGarage={() => setIsGarageOpen(true)}
        onSelectModel={handleSelectModel}
      />

      {/* Main Single Page View Layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-28 md:pt-32 pb-16 space-y-12 relative z-10">
        {/* VIEW 1: HERO DISPLAY SECTION */}
        <section
          id="lambo-hero-section"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-137.5 lg:min-h-155 relative"
        >
          {/* LEFT COLUMN: Majestic Display Typography and Description */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center text-left">
            <div className="space-y-1">
              <span className="text-[11px] font-mono tracking-[0.3em] text-[#FFC000] uppercase font-semibold">
                SANT'AGATA BOLOGNESE • {activeModel.specs.engine}
              </span>

              {/* Shouting display size text */}
              <h1 className="font-display text-[54px] md:text-[80px] lg:text-[96px] font-light uppercase leading-[0.92] tracking-tighter m-0 select-none">
                {activeModel.name}
              </h1>

              <p className="text-[13px] md:text-[15px] uppercase tracking-[0.25em] font-light text-[#F5F5F5] opacity-80 pt-1">
                {activeModel.slogan}
              </p>
            </div>

            <p className="text-[14px] text-[#7D7D7D] leading-relaxed max-w-md m-0">
              {activeModel.description}
            </p>

            {/* Quick Actions & Static Spec Pills */}
            <div className="flex flex-wrap gap-3 pt-3">
              <button
                onClick={() => {
                  const element = document.getElementById(
                    "lambo-configurator-container",
                  );
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="bg-[#FFC000] text-black px-8 py-3.5 text-[14px] uppercase font-bold rounded-none hover:bg-[#917300] transition-colors border-none cursor-pointer"
              >
                Discover More
              </button>

              <button
                onClick={() => setIsGarageOpen(true)}
                className="bg-transparent text-white px-8 py-3.5 text-[13px] uppercase font-normal tracking-wider rounded-none border border-white/30 hover:bg-[#1EAEDB]/20 hover:border-[#1EAEDB] transition-all cursor-pointer"
              >
                My Inventory
              </button>
            </div>

            {/* Model Cycle Quick Select Pills */}
            <div className="pt-6 flex space-x-3 items-center">
              <span className="text-[10px] font-mono text-[#494949] uppercase tracking-widest">
                Models Line
              </span>
              <div className="flex items-center space-x-2 bg-black/40 border border-white/5 p-1">
                {VEHICLES.map((v) => {
                  const isCurrent = v.id === activeModel.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => handleSelectModel(v.id)}
                      className={`px-3 py-1.5 text-[11px] font-mono uppercase transition-all rounded-none border-none cursor-pointer ${
                        isCurrent
                          ? "bg-[#FFC000] text-black font-semibold"
                          : "text-[#7D7D7D] hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {v.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Atmospheric Render Spotlight Frame */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-95 lg:min-h-120">
            {/* Dynamic Halo glow behind the vehicle based on the active customize paint color! */}
            <div
              className="absolute w-[80%] aspect-video rounded-full blur-[90px] opacity-35 max-w-lg transition-all duration-700 select-none pointer-events-none"
              style={{ backgroundColor: selectedColor.hex }}
            />

            {/* High-Contrast Luxury Showcase Graphic Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModel.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.55 }}
                className="w-full relative z-10"
              >
                <div className="w-full aspect-video overflow-hidden bg-linear-to-tr from-[#181818] to-[#000000] border border-white/5 relative group p-1 shadow-2xl">
                  {/* Decorative technical coordinate grids */}
                  <div className="absolute top-2 left-2 text-[8px] font-mono text-white/25 select-none uppercase">
                    SYS.GRID.ACTIVE // LATENCY 0.4s
                  </div>
                  <div className="absolute bottom-2 left-2 text-[8px] font-mono text-white/25 select-none uppercase">
                    LAMB_ENG_AD_PERS: {selectedColor.id.toUpperCase()}
                  </div>

                  {/* Studio Spotlit Image */}
                  <img
                    src={activeModel.imagePath}
                    alt={activeModel.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover select-none relative z-10 filter hover:contrast-125 transition-all duration-500"
                  />

                  {/* Aesthetic Shadow overlay covering bottom area */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#000000]/80 to-transparent z-20 pointer-events-none"></div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Hexagonal Pause Button & Video/Slide control (Geometry DNA representation) */}
            <div className="absolute bottom-4 right-4 z-30 flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#7D7D7D] mb-0.5 m-0 font-mono">
                  CYCLE TIMELINE ACTIVE
                </p>
                <p className="text-[12px] uppercase font-mono m-0 text-white">
                  AUTOPILOT TOUR
                </p>
              </div>
              <div
                id="hexagonal-playback-trigger"
                onClick={() => setIsAutoRotating(!isAutoRotating)}
                className="w-12 h-12 border border-white/30 flex items-center justify-center cursor-pointer hover:border-white hover:scale-105 transition-all"
                style={{
                  clipPath:
                    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                  backgroundColor: isAutoRotating ? "#FFC000" : "transparent",
                }}
              >
                {isAutoRotating ? (
                  <Pause className="w-4 h-4 text-black font-bold fill-black" />
                ) : (
                  <Play className="w-4 h-4 text-white ml-0.5" />
                )}
              </div>
            </div>

            {/* Rotating Specs Pill overlay */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 z-20 hidden md:flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#FFC000] animate-ping" />
              <span className="text-[10px] font-mono text-white tracking-widest uppercase">
                {activeModel.specs.power} HPEV
              </span>
            </div>
          </div>
        </section>

        {/* VIEW 2: SPLIT SCREEN INTERACTIVE CONFIGURATOR & INSTRUMENT SIMULATOR */}
        <section
          id="lambo-customizer-dashboard"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8"
        >
          {/* Left Column: Configurator Form Area (Ad Personam Engine) */}
          <div className="lg:col-span-5 h-full">
            <ConfiguratorPanel
              model={activeModel}
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
              selectedWheel={selectedWheel}
              onSelectWheel={setSelectedWheel}
              selectedInterior={selectedInterior}
              onSelectInterior={setSelectedInterior}
              onSaveConfig={handleSaveConfig}
            />
          </div>

          {/* Right Column: Engine Synthesizer & Detailed Dynamic Telemetry */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            {/* The exhaust simulator */}
            <EngineRevSimulator
              modelId={activeModel.id}
              modelName={activeModel.name}
            />

            {/* The real-time telemetry specs indicators */}
            <TechStats specs={activeModel.specs} modelName={activeModel.name} />

            {/* Fine print design disclaimer row */}
            <div className="p-5 bg-[#181818] border border-white/5 flex flex-col sm:flex-row items-center sm:justify-between text-[11px] text-[#494949] space-y-4 sm:space-y-0 select-none">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-white/20" />
                <span>OFFICIAL WARRANTY ACCREDITED</span>
              </div>
              <div className="flex space-x-6">
                <span>WLTP AVERAGES COMMITTED</span>
                <span>ORIGIN: BOLOGNA, IT</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FIXED FOOTER CONTROLS INDICATOR LOOP */}
      <footer
        id="lambo-video-footer"
        className="fixed bottom-0 left-0 w-full h-15 flex flex-col justify-end z-40 bg-black/90 md:bg-transparent pointer-events-none"
      >
        {/* Dynamic Rotation Slide Progress bar */}
        <div className="w-full h-0.5 bg-white/10 relative">
          <div
            className="absolute left-0 top-0 h-full bg-[#FFC000] transition-all duration-150"
            style={{ width: `${rotationProgress}%` }}
          />
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center select-none text-[10px] font-mono text-[#7D7D7D]">
          <div className="flex space-x-6 md:space-x-12 select-none pointer-events-auto">
            <div className="flex flex-col">
              <span className="uppercase tracking-widest text-[#494949] font-semibold">
                COMBINED CO₂
              </span>
              <span className="text-white text-[11px] uppercase mt-0.5">
                {activeModel.specs.emissions}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="uppercase tracking-widest text-[#494949] font-semibold">
                FUEL CONS.
              </span>
              <span className="text-white text-[11px] uppercase mt-0.5">
                {activeModel.specs.consumption}
              </span>
            </div>
          </div>
          <span className="uppercase text-[#494949] font-semibold hidden sm:inline">
            DESIGNED IN SANT'AGATA • PRESENTED GLOBALLY
          </span>
        </div>
      </footer>

      {/* SIDE GARAGE BOOKMARKS DRAWER CONTROLLER */}
      {isGarageOpen && (
        <ActiveGarage
          configs={garageConfigs}
          onClose={() => setIsGarageOpen(false)}
          onDeleteConfig={handleDeleteConfig}
          onLoadConfig={handleLoadConfig}
        />
      )}
    </div>
  );
}
