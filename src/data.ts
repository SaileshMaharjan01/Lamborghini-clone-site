import { VehicleModel } from "./types";

export const VEHICLES: VehicleModel[] = [
  {
    id: "temerario",
    name: "TEMERARIO",
    slogan: "YOU CAN'T HIDE WHO YOU ARE",
    description: "The new V10 hybrid twin-turbo supercar from Sant'Agata Bolognese. Combining an all-new 10,000 RPM twin-turbo V10 with three advanced electric motors for unprecedented aerodynamic control and visceral power.",
    basePrice: "$357,000",
    imagePath: "/src/assets/images/lamborghini_temerario_studio_1779891771610.png",
    specs: {
      power: "920 CV",
      engine: "V10 Twin-Turbo Hybrid",
      acceleration: "2.7s",
      topSpeed: "343 km/h",
      transmission: "8-speed Dual Clutch",
      emissions: "285 g/km",
      consumption: "12.5 L/100km",
      batteryCapacity: "3.8 kWh"
    },
    colors: [
      { id: "oro", name: "Oro Temerario", hex: "#FFC000", accentClass: "shadow-[#FFC000]/30", price: "Included" },
      { id: "verde", name: "Verde Mantis", hex: "#10B981", accentClass: "shadow-[#10B981]/30", price: "$9,500" },
      { id: "rosso", name: "Rosso Efesto", hex: "#EF4444", accentClass: "shadow-[#EF4444]/30", price: "$9,500" },
      { id: "blu", name: "Blu Astraeus", hex: "#3860BE", accentClass: "shadow-[#3860BE]/30", price: "$12,000" },
      { id: "nero", name: "Nero Noctis Matte", hex: "#1A1A1A", accentClass: "shadow-white/10", price: "$14,500" }
    ],
    wheels: [
      { id: "titanium", name: "Carbon-Hex Forged", type: "Forged Alloy", finish: "Titanium Matte", price: "Included" },
      { id: "bronze", name: "Scuderia Bronze", type: "Monoblock Forged", finish: "Satin Bronze", price: "$4,800" },
      { id: "aeroblade", name: "Aero-Blade Carbon", type: "Carbon Fiber Composite", finish: "Gloss Carbon", price: "$11,200" }
    ],
    interiors: [
      { id: "sportivo", name: "Sportivo Alcantara", material: "Alcantara & Leather trim", color: "Nero Ade with Giallo stitching", stitching: "Giallo Taurus" },
      { id: "corsa", name: "Corsa Racing Pack", material: "Uncompromising Matte Carbon", color: "Nero Ade with Arancio Stitching", stitching: "Arancio Leonis" },
      { id: "uniquo", name: "Uniquo Comfort Trim", material: "Saddle-Grade Aniline Leather", color: "Terra Elene Earth Tone", stitching: "Matching Tone" }
    ]
  },
  {
    id: "revuelto",
    name: "REVUELTO",
    slogan: "FROM THE SHADOWS TO THE LIGHT",
    description: "The first super sports V12 hybrid plug-in HPEV (High Performance Electrified Vehicle). A high-speed automotive sculpture powered by a mid-mounted nat-asp 6.5-liter V12 combined with three torque-vectoring electric motors.",
    basePrice: "$608,000",
    imagePath: "/src/assets/images/lamborghini_revuelto_studio_1779891797435.png",
    specs: {
      power: "1015 CV",
      engine: "6.5L V12 Plug-In Hybrid",
      acceleration: "2.5s",
      topSpeed: "350 km/h",
      transmission: "8-speed Dual Clutch",
      emissions: "302 g/km",
      consumption: "13.4 L/100km",
      batteryCapacity: "3.8 kWh"
    },
    colors: [
      { id: "giallo", name: "Giallo Auge", hex: "#FFCE3E", accentClass: "shadow-[#FFCE3E]/30", price: "Included" },
      { id: "verde_selvans", name: "Verde Selvans", hex: "#059669", accentClass: "shadow-[#059669]/30", price: "$9,500" },
      { id: "arancio", name: "Arancio Apodis", hex: "#F97316", accentClass: "shadow-[#F97316]/30", price: "$12,000" },
      { id: "viola", name: "Viola Pasifae", hex: "#8B5CF6", accentClass: "shadow-[#8B5CF6]/30", price: "$14,500" },
      { id: "grigio", name: "Grigio Acheso", hex: "#52525B", accentClass: "shadow-zinc-500/20", price: "$11,200" }
    ],
    wheels: [
      { id: "alione", name: "Alione forged", type: "Cast Split Spoke", finish: "Gloss Black", price: "Included" },
      { id: "dimera", name: "Dione Titanium", type: "Forged Alloy", finish: "Matte Titanium", price: "$6,200" },
      { id: "corsa_wheel", name: "Corsa Carbon composite", type: "Full Carbon Fiber", finish: "Carbon Satin", price: "$15,800" }
    ],
    interiors: [
      { id: "sportivo_v12", name: "Sportivo Leather Trim", material: "Full Grain Italian Nappa Leather", color: "Nero Ade with Giallo highlights", stitching: "Giallo Taurus" },
      { id: "sculpture", name: "Geometric Carbon", material: "Laser-perforated Alcantara", color: "Rosso Alala deep red contrast", stitching: "Rosso Alala" },
      { id: "executive", name: "Executive Monochromatic", material: "Fine-grain premium smooth hide", color: "Grigio Octans stealth gray", stitching: "Tone-on-Tone" }
    ]
  },
  {
    id: "urus_se",
    name: "URUS SE",
    slogan: "DARING RAISES THE BAR",
    description: "The hybrid Super SUV that breaks boundaries. Combining a twin-turbocharged 4.0-liter V8 engine with a modern high-performance electric motor to deliver unmatched luxury and state-of-the-art permanent torque vectoring.",
    basePrice: "$258,000",
    imagePath: "/src/assets/images/lamborghini_urus_se_studio_1779891823689.png",
    specs: {
      power: "800 CV",
      engine: "4.0L V8 Twin-Turbo Hybrid",
      acceleration: "3.4s",
      topSpeed: "312 km/h",
      transmission: "8-speed Automatic",
      emissions: "215 g/km",
      consumption: "10.8 L/100km",
      batteryCapacity: "25.9 kWh"
    },
    colors: [
      { id: "oro_borealis", name: "Oro Borealis", hex: "#EAB308", accentClass: "shadow-yellow-500/30", price: "Included" },
      { id: "verde_viper", name: "Verde Viper", hex: "#16A34A", accentClass: "shadow-green-600/30", price: "$7,800" },
      { id: "blu_eleos", name: "Blu Eleos Metallic", hex: "#2563EB", accentClass: "shadow-blue-600/30", price: "$8,500" },
      { id: "bianco", name: "Bianco Monocerus", hex: "#F3F4F6", accentClass: "shadow-slate-400/30", price: "Included" },
      { id: "nero_helene", name: "Nero Helene Metallic", hex: "#27272A", accentClass: "shadow-white/10", price: "$5,500" }
    ],
    wheels: [
      { id: "taigete", name: "Taigete Matte", type: "Satin Monoblock", finish: "Matte Black Rim", price: "Included" },
      { id: "nath", name: "Nath Machined", type: "Diamond Cut Forged", finish: "Machine-faced Graphite", price: "$3,400" },
      { id: "herodios", name: "Herodios Offroad Special", type: "Reinforced Alloy", finish: "Satin Bronze Offroad", price: "$6,900" }
    ],
    interiors: [
      { id: "sportivo_suv", name: "Sportivo Leather Bicolor", material: "Heavy-Duty Leather", color: "Bicolor Giallo Auge & Nero", stitching: "Giallo Auge" },
      { id: "elegante", name: "Elegante Bicolor", material: "Plush Nappa Hide with diamond quilt", color: "Nero Ade & Terra Earth", stitching: "Contrasting Cream" },
      { id: "urban", name: "Suede Alcantara Urban", material: "Suede Alcantara & lightweight carbon", color: "Stealth Grigio anthracite", stitching: "Stealth Gray" }
    ]
  }
];
