export interface VehicleSpec {
  power: string;         // e.g. "920 CV"
  engine: string;        // e.g. "V10 Twin-Turbo Hybrid"
  acceleration: string;  // e.g. "2.7s"
  topSpeed: string;      // e.g. "343 km/h"
  transmission: string;  // e.g. "8-speed Dual Clutch"
  emissions: string;     // e.g. "285 g/km"
  consumption: string;   // e.g. "12.5 L/100km"
  batteryCapacity: string; // e.g. "3.8 kWh"
}

export interface ExteriorColor {
  id: string;
  name: string;
  hex: string;
  accentClass: string;
  price: string;
}

export interface WheelOption {
  id: string;
  name: string;
  type: string;
  finish: string;
  price: string;
}

export interface InteriorOption {
  id: string;
  name: string;
  material: string;
  color: string;
  stitching: string;
}

export interface VehicleModel {
  id: string;
  name: string;
  slogan: string;
  description: string;
  basePrice: string;
  specs: VehicleSpec;
  imagePath: string;
  colors: ExteriorColor[];
  wheels: WheelOption[];
  interiors: InteriorOption[];
}

export interface SavedConfiguration {
  id: string;
  modelId: string;
  modelName: string;
  color: ExteriorColor;
  wheel: WheelOption;
  interior: InteriorOption;
  timestamp: string;
  totalPrice: string;
  ownerName: string;
}
