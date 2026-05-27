import React, { useState } from "react";
import { Menu, X, Car, Bookmark, ShieldAlert, Award, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  garageCount: number;
  onOpenGarage: () => void;
  onSelectModel: (id: string) => void;
}

export default function Navbar({ garageCount, onOpenGarage, onSelectModel }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav id="lambo-navbar" className="fixed top-0 left-0 w-full px-6 md:px-12 py-6 md:py-8 flex justify-between items-center z-50 bg-gradient-to-b from-black/80 to-transparent">
        {/* Hamburger Menu Action */}
        <div 
          id="nav-menu-toggle"
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="flex flex-col space-y-1.5">
            <span className="w-6 h-[1px] bg-white transition-all group-hover:bg-[#FFC000]"></span>
            <span className="w-4 h-[1px] bg-white transition-all group-hover:w-6 group-hover:bg-[#FFC000]"></span>
            <span className="w-6 h-[1px] bg-white transition-all group-hover:bg-[#FFC000]"></span>
          </div>
          <span className="text-[13px] font-normal uppercase tracking-[0.18em] text-white group-hover:text-[#FFC000] transition-colors hidden sm:inline">
            Menu
          </span>
        </div>

        {/* Center Lamborghini Crest Shield & Brand Title */}
        <div id="nav-brand-logo" className="flex items-center space-x-3 cursor-pointer select-none" onClick={() => onSelectModel("temerario")}>
          <svg width="28" height="34" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 transition-all hover:scale-105">
            <path d="M20 0L38 11V37L20 48L2 37V11L20 0Z" fill="#FFC000" />
            <path d="M20 3L35 12V35L20 45L5 35V12L20 3Z" fill="#000000" />
            {/* Minimal stylized Bull logo */}
            <path d="M20 12L24 16L22 20L25 24L20 32L15 24L18 20L16 16L20 12Z" fill="#FFC000" />
            <path d="M12 18H28" stroke="#FFC000" strokeWidth="1" />
          </svg>
          <span className="font-display text-[15px] md:text-[17px] font-bold uppercase tracking-[0.3em] text-white">
            Lamborghini <span className="text-[#FFC000]">Digital</span>
          </span>
        </div>

        {/* Right Action Icons */}
        <div id="nav-actions" className="flex items-center space-x-6">
          {/* Garage Saved Items Indicator */}
          <button 
            id="nav-garage-btn"
            onClick={onOpenGarage}
            className="relative flex items-center space-x-2 text-white/80 hover:text-[#FFC000] hover:scale-105 transition-all bg-transparent border-none cursor-pointer p-1"
          >
            <Bookmark className="w-5 h-5" />
            {garageCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#FFC000] text-black text-[9px] font-bold w-4 h-4 flex items-center justify-center font-mono">
                {garageCount}
              </span>
            )}
            <span className="text-[12px] uppercase tracking-widest hidden md:inline ml-1">My Garage</span>
          </button>
        </div>
      </nav>

      {/* Main Hamburger Overlay Drawer (Pure Lambo Jet-Black Cathedral Mode) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex"
          >
            {/* Content Container (Grid) */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-16 py-10 flex flex-col justify-between h-full relative">
              
              {/* Top Row */}
              <div className="flex justify-between items-center border-b border-white/10 pb-6">
                <span className="text-[12px] uppercase tracking-[0.3em] font-mono text-[#7D7D7D]">
                  SANT'AGATA BOLOGNESE • BRAND DISCOVERY
                </span>
                <button 
                  id="menu-close-btn"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-2 text-white/70 hover:text-[#FFC000] bg-transparent border-none cursor-pointer"
                >
                  <span className="text-[12px] uppercase tracking-widest">Close</span>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Main Nav Links Section (Large Shouting Uppercase Labels) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-auto">
                <div className="flex flex-col space-y-6">
                  <span className="text-[11px] text-[#FFC000] uppercase tracking-[0.2em] font-mono">SELECT MODEL HORIZON</span>
                  
                  <button 
                    onClick={() => { onSelectModel("temerario"); setIsOpen(false); }}
                    className="text-left bg-transparent border-none text-white hover:text-[#FFC000] transition-colors p-0 cursor-pointer"
                  >
                    <h2 className="font-display text-4xl md:text-6xl font-normal uppercase leading-none tracking-tighter m-0">
                      TEMERARIO
                    </h2>
                    <span className="text-[11px] text-[#7D7D7D] tracking-widest font-mono uppercase">V10 TWIN-TURBO • 920 CV HPEV</span>
                  </button>

                  <button 
                    onClick={() => { onSelectModel("revuelto"); setIsOpen(false); }}
                    className="text-left bg-transparent border-none text-white hover:text-[#FFC000] transition-colors p-0 cursor-pointer"
                  >
                    <h2 className="font-display text-4xl md:text-6xl font-normal uppercase leading-none tracking-tighter m-0">
                      REVUELTO
                    </h2>
                    <span className="text-[11px] text-[#7D7D7D] tracking-widest font-mono uppercase">V12 PLUG-IN • 1015 CV HPEV</span>
                  </button>

                  <button 
                    onClick={() => { onSelectModel("urus_se"); setIsOpen(false); }}
                    className="text-left bg-transparent border-none text-white hover:text-[#FFC000] transition-colors p-0 cursor-pointer"
                  >
                    <h2 className="font-display text-4xl md:text-6xl font-normal uppercase leading-none tracking-tighter m-0">
                      URUS SE
                    </h2>
                    <span className="text-[11px] text-[#7D7D7D] tracking-widest font-mono uppercase">V8 TWIN-TURBO • 800 CV HYBRID</span>
                  </button>
                </div>

                <div className="flex flex-col space-y-8 justify-center border-t md:border-t-0 md:border-l border-white/10 md:pl-16 pt-8 md:pt-0">
                  <div>
                    <div className="flex items-center space-x-2 text-white mb-2">
                      <Award className="w-5 h-5 text-[#FFC000]" />
                      <span className="text-[13px] uppercase tracking-widest font-normal">Lamborghini DNA</span>
                    </div>
                    <p className="text-[13px] text-[#7D7D7D] leading-relaxed max-w-sm m-0">
                      A visual language defined by Hexagonal lines, aeronatical design components, and the uncompromising pursuit of extreme speed on land.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 text-white mb-2">
                      <ShieldAlert className="w-5 h-5 text-[#FFC000]" />
                      <span className="text-[13px] uppercase tracking-widest font-normal">HPEV Clean Performance</span>
                    </div>
                    <p className="text-[13px] text-[#7D7D7D] leading-relaxed max-w-sm m-0">
                      Our new generation combines mid-mounted atmospheric and turbocharged cylinders with localized electric units, cutting carbon emissions while breaking torque curves.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 text-white mb-2">
                      <FileText className="w-5 h-5 text-[#FFC000]" />
                      <span className="text-[13px] uppercase tracking-widest font-normal">Contact Sant'Agata</span>
                    </div>
                    <span className="text-[12px] font-mono text-[#FFC000] cursor-pointer hover:underline block">
                      dealer-locator.lamborghini.com
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex flex-col sm:flex-row justify-between items-center border-t border-white/10 pt-6 text-[10px] font-mono text-[#494949] space-y-2 sm:space-y-0">
                <span>© 2026 AUTOMOBILI LAMBORGHINI S.P.A. ALL RIGHTS RESERVED.</span>
                <span className="text-[#7D7D7D]">DESIGN INSPIRED BY THE DIGITAL CATHEDRAL</span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
