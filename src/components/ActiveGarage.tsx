import React from "react";
import { SavedConfiguration } from "../types";
import { Trash2, Key, Calendar, Award, ExternalLink, X, Car } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ActiveGarageProps {
  configs: SavedConfiguration[];
  onClose: () => void;
  onDeleteConfig: (id: string) => void;
  onLoadConfig: (config: SavedConfiguration) => void;
}

export default function ActiveGarage({
  configs,
  onClose,
  onDeleteConfig,
  onLoadConfig
}: ActiveGarageProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex justify-end">
      {/* Drawer Container */}
      <div id="garage-drawer" className="w-full max-w-xl bg-[#181818] border-l border-white/10 h-full flex flex-col justify-between text-white shadow-2xl overflow-hidden relative">
        
        {/* Dynamic design system styling grid lines background */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-[#FFC000]"></div>

        {/* Header */}
        <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Car className="w-6 h-6 text-[#FFC000]" />
            <div>
              <h2 className="font-display text-xl uppercase tracking-tighter m-0 font-normal">
                MY DIGITAL GARAGE
              </h2>
              <span className="text-[10px] text-[#7D7D7D] font-mono uppercase tracking-widest block">
                {configs.length} REGISTERED COMMISSION CERTIFICATES
              </span>
            </div>
          </div>
          <button 
            id="garage-close-btn"
            onClick={onClose}
            className="text-[#7D7D7D] hover:text-white bg-transparent border-none cursor-pointer py-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {configs.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center space-y-4">
              <div className="w-16 h-16 border border-white/10 flex items-center justify-center" style={{ clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" }}>
                <Key className="w-6 h-6 text-[#7D7D7D]" />
              </div>
              <div>
                <span className="text-[13px] uppercase tracking-wider text-white select-none">GARAGE IS VACANT</span>
                <p className="text-[12px] text-[#7D7D7D] max-w-xs mx-auto mt-2 leading-relaxed m-0">
                  Configure a model of your choice, enter your designer handle in the Ad Personam panel, and submit your custom build to register it into your permanent stable.
                </p>
              </div>
            </div>
          ) : (
            <AnimatePresence>
              {configs.map((config) => (
                <motion.div
                  key={config.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-[#202020] border border-white/5 p-5 relative select-none"
                >
                  {/* Decorative corner tag */}
                  <div className="absolute top-0 right-0 py-1 px-3 bg-[#FFC000] text-black text-[9px] font-bold font-mono uppercase">
                    CERTIFIED • {config.modelName}
                  </div>

                  {/* Body elements */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline pr-24 pt-1">
                      <div>
                        <span className="text-[9px] text-[#7D7D7D] font-mono uppercase block">COMMISSIONED FOR</span>
                        <span className="text-[14px] uppercase font-bold text-white font-mono">{config.ownerName}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-t border-b border-white/5 py-3 text-[11px] text-[#7D7D7D]">
                      <div>
                        <span className="font-mono text-[9px] uppercase block mb-0.5">PAINT</span>
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 inline-block shrink-0 border border-white/20" style={{ backgroundColor: config.color.hex }}></span>
                          <span className="text-white truncate uppercase text-[10px]">{config.color.name}</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] uppercase block mb-0.5">RIMS</span>
                        <span className="text-white truncate block uppercase text-[10px]">{config.wheel.name}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] uppercase block mb-0.5">INTERIOR</span>
                        <span className="text-white truncate block uppercase text-[10px]">{config.interior.name}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1 text-[11px] font-mono">
                      <div className="flex items-center space-x-1 text-[#494949]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(config.timestamp).toLocaleDateString()}</span>
                      </div>
                      <div className="text-white font-semibold">
                        {config.totalPrice}
                      </div>
                    </div>

                    {/* Actions button strip */}
                    <div className="flex space-x-2 pt-2">
                      <button
                        onClick={() => onLoadConfig(config)}
                        className="bg-white/10 hover:bg-[#FFC000] hover:text-black border-none text-white text-[11px] uppercase py-2 px-3 flex-1 transition-all rounded-none cursor-pointer flex items-center justify-center font-mono"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1" />
                        Load Spec Info
                      </button>
                      <button
                        onClick={() => onDeleteConfig(config.id)}
                        className="bg-transparent border border-white/10 hover:border-red-500 hover:text-red-500 text-[#7D7D7D] text-[11px] uppercase py-2 px-3 transition-colors rounded-none cursor-pointer flex items-center justify-center font-mono"
                        title="Deregister Certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-black/40 text-[11px] text-[#7D7D7D] font-mono flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Award className="w-4 h-4 text-[#FFC000]" />
            <span>AD PERSONAM REGISTRY REGISTER DEPT</span>
          </div>
          <span>BOLOGNA, ITALY</span>
        </div>

      </div>
    </div>
  );
}
