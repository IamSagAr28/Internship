// Product Database
const products = [
  {
    id: 1,
    name: "Premium 500W Monocrystalline Solar Panel",
    brand: "SolarMax Pro",
    price: 15000,
    originalPrice: 18000,
    image: "images/products/panel-500w.jpg",
    category: "panels",
    type: "on-grid",
    wattage: 500,
    efficiency: "21.5%",
    warranty: "25 years",
    inStock: true,
    featured: true,
    description: "High-efficiency monocrystalline solar panel designed for maximum power generation. Perfect for residential rooftop installations with industry-leading warranty and performance guarantee.",
    specs: {
      dimensions: "2108 x 1048 x 40 mm",
      weight: "27.5 kg",
      cells: "144 Half-Cut Monocrystalline",
      voltage: "49.5V",
      current: "10.1A",
      tempCoefficient: "-0.35%/°C"
    },
    benefits: [
      "21.5% high conversion efficiency",
      "Excellent low-light performance",
      "PID resistance and anti-corrosion",
      "Withstands heavy snow and wind loads",
      "25-year linear power warranty"
    ]
  },
  {
    id: 2,
    name: "300W Polycrystalline Solar Panel",
    brand: "EcoSolar",
    price: 9000,
    originalPrice: 11000,
    image: "images/products/panel-300w.jpg",
    category: "panels",
    type: "on-grid",
    wattage: 300,
    efficiency: "18.5%",
    warranty: "20 years",
    inStock: true,
    featured: true,
    description: "Cost-effective polycrystalline panel ideal for larger installations. Reliable performance with excellent value for money.",
    specs: {
      dimensions: "1640 x 992 x 40 mm",
      weight: "18.5 kg",
      cells: "72 Polycrystalline",
      voltage: "36.3V",
      current: "8.26A",
      tempCoefficient: "-0.45%/°C"
    },
    benefits: [
      "Budget-friendly option",
      "Proven reliability",
      "Good performance in high temperatures",
      "20-year product warranty"
    ]
  },
  {
    id: 3,
    name: "1000W Bifacial Solar Panel",
    brand: "SolarMax Pro",
    price: 28000,
    originalPrice: 32000,
    image: "images/products/panel-1000w.jpg",
    category: "panels",
    type: "on-grid",
    wattage: 1000,
    efficiency: "22.8%",
    warranty: "30 years",
    inStock: true,
    featured: true,
    description: "Next-generation bifacial technology captures sunlight from both sides for up to 30% more energy generation. Premium choice for commercial installations.",
    specs: {
      dimensions: "2384 x 1303 x 35 mm",
      weight: "35 kg",
      cells: "182 Half-Cut Monocrystalline Bifacial",
      voltage: "49.5V",
      current: "20.2A",
      tempCoefficient: "-0.28%/°C"
    },
    benefits: [
      "Bifacial technology for extra power",
      "Industry-leading 22.8% efficiency",
      "30-year performance warranty",
      "Ideal for commercial projects"
    ]
  },
  {
    id: 4,
    name: "5kW On-Grid Solar Inverter",
    brand: "InverPower",
    price: 45000,
    originalPrice: 52000,
    image: "images/products/inverter-ongrid.jpg",
    category: "inverters",
    type: "on-grid",
    wattage: 5000,
    efficiency: "98.5%",
    warranty: "10 years",
    inStock: true,
    featured: false,
    description: "High-efficiency grid-tied inverter with WiFi monitoring. Maximum power point tracking (MPPT) ensures optimal performance in all weather conditions.",
    specs: {
      dimensions: "520 x 470 x 240 mm",
      weight: "32 kg",
      inputVoltage: "200-850V DC",
      outputVoltage: "230V AC",
      phases: "Single Phase",
      protection: "IP65"
    },
    benefits: [
      "98.5% conversion efficiency",
      "Smart WiFi monitoring",
      "Dual MPPT tracking",
      "10-year manufacturer warranty"
    ]
  },
  {
    id: 5,
    name: "3kW Hybrid Solar Inverter with Battery",
    brand: "HybridTech",
    price: 65000,
    originalPrice: 75000,
    image: "images/products/inverter-hybrid.jpg",
    category: "inverters",
    type: "hybrid",
    wattage: 3000,
    efficiency: "97.5%",
    warranty: "8 years",
    inStock: true,
    featured: true,
    description: "Versatile hybrid inverter that works with batteries for 24/7 power backup. Intelligent energy management switches seamlessly between solar, battery, and grid.",
    specs: {
      dimensions: "482 x 440 x 195 mm",
      weight: "25 kg",
      inputVoltage: "120-450V DC",
      outputVoltage: "230V AC",
      batteryVoltage: "48V",
      protection: "IP65"
    },
    benefits: [
      "Works with or without battery",
      "24/7 power backup capability",
      "Smart load management",
      "Mobile app monitoring"
    ]
  },
  {
    id: 6,
    name: "10kW Off-Grid Solar Inverter",
    brand: "PowerGrid Pro",
    price: 85000,
    originalPrice: 95000,
    image: "images/products/inverter-offgrid.jpg",
    category: "inverters",
    type: "off-grid",
    wattage: 10000,
    efficiency: "96%",
    warranty: "7 years",
    inStock: true,
    featured: false,
    description: "Robust off-grid inverter for complete energy independence. Perfect for remote locations or areas with unreliable grid power.",
    specs: {
      dimensions: "650 x 560 x 280 mm",
      weight: "48 kg",
      inputVoltage: "200-900V DC",
      outputVoltage: "230V AC",
      batteryVoltage: "96V",
      protection: "IP54"
    },
    benefits: [
      "Complete grid independence",
      "High surge capacity",
      "Advanced battery management",
      "Rugged design for harsh conditions"
    ]
  },
  {
    id: 7,
    name: "150Ah Lithium Solar Battery",
    brand: "PowerStore",
    price: 42000,
    originalPrice: 48000,
    image: "images/products/battery-lithium.jpg",
    category: "batteries",
    type: "hybrid",
    wattage: 7680,
    efficiency: "95%",
    warranty: "10 years",
    inStock: true,
    featured: true,
    description: "Advanced lithium-ion battery with 6000+ cycle life. Lightweight, compact design with built-in BMS for safety and longevity.",
    specs: {
      dimensions: "600 x 400 x 200 mm",
      weight: "45 kg",
      capacity: "150Ah",
      voltage: "51.2V",
      cycleLife: "6000+ cycles",
      chemistry: "LiFePO4"
    },
    benefits: [
      "6000+ deep discharge cycles",
      "10-year warranty",
      "Lightweight and compact",
      "Built-in battery management system"
    ]
  },
  {
    id: 8,
    name: "200Ah Tubular Lead-Acid Battery",
    brand: "PowerStore",
    price: 18000,
    originalPrice: 21000,
    image: "images/products/battery-leadacid.jpg",
    category: "batteries",
    type: "off-grid",
    wattage: 2400,
    efficiency: "85%",
    warranty: "5 years",
    inStock: true,
    featured: false,
    description: "Reliable tubular battery technology with proven track record. Cost-effective solution for backup power applications.",
    specs: {
      dimensions: "520 x 240 x 450 mm",
      weight: "68 kg",
      capacity: "200Ah",
      voltage: "12V",
      cycleLife: "1500 cycles",
      technology: "Tubular Plate"
    },
    benefits: [
      "Proven tubular technology",
      "Low maintenance",
      "Budget-friendly",
      "5-year replacement warranty"
    ]
  },
  {
    id: 9,
    name: "5kW Rooftop Installation Kit",
    brand: "MountPro",
    price: 25000,
    originalPrice: 30000,
    image: "images/products/kit-rooftop.jpg",
    category: "accessories",
    type: "on-grid",
    wattage: 5000,
    efficiency: "N/A",
    warranty: "15 years",
    inStock: true,
    featured: false,
    description: "Complete mounting solution for rooftop solar installations. Includes aluminum frames, clamps, rails, and all necessary hardware.",
    specs: {
      material: "Anodized Aluminum",
      suitableFor: "Pitched & Flat Roofs",
      panelCapacity: "16-18 panels",
      windLoad: "Up to 150 km/h",
      snowLoad: "2400 Pa",
      warranty: "15 years structural"
    },
    benefits: [
      "Corrosion-resistant aluminum",
      "Easy installation",
      "Suitable for all roof types",
      "Engineered for Indian weather"
    ]
  },
  {
    id: 10,
    name: "Ground Mount Structure - 10kW",
    brand: "MountPro",
    price: 45000,
    originalPrice: 52000,
    image: "images/products/kit-ground.jpg",
    category: "accessories",
    type: "on-grid",
    wattage: 10000,
    efficiency: "N/A",
    warranty: "20 years",
    inStock: true,
    featured: false,
    description: "Heavy-duty ground mounting system for large-scale installations. Hot-dip galvanized steel ensures decades of reliable service.",
    specs: {
      material: "Galvanized Steel",
      suitableFor: "Ground Installation",
      panelCapacity: "30-35 panels",
      windLoad: "Up to 180 km/h",
      foundationType: "Concrete/Screw Pile",
      warranty: "20 years structural"
    },
    benefits: [
      "Industrial-grade construction",
      "Pre-engineered design",
      "Flexible tilt angles",
      "20-year structural warranty"
    ]
  },
  {
    id: 11,
    name: "Smart Energy Monitoring System",
    brand: "SmartSolar",
    price: 12000,
    originalPrice: 15000,
    image: "images/products/monitor-smart.jpg",
    category: "accessories",
    type: "on-grid",
    wattage: 0,
    efficiency: "N/A",
    warranty: "3 years",
    inStock: true,
    featured: false,
    description: "Real-time monitoring of your solar system performance via WiFi. Track generation, consumption, and savings from your smartphone.",
    specs: {
      connectivity: "WiFi / 4G",
      compatibility: "All inverter brands",
      display: "7-inch touch screen",
      app: "iOS & Android",
      dataLogging: "Lifetime cloud storage",
      alerts: "SMS/Email notifications"
    },
    benefits: [
      "Real-time performance tracking",
      "Mobile app control",
      "Lifetime data storage",
      "System fault alerts"
    ]
  },
  {
    id: 12,
    name: "Solar Cable & Connectors Kit",
    brand: "CableTech",
    price: 5000,
    originalPrice: 6500,
    image: "images/products/cable-kit.jpg",
    category: "accessories",
    type: "on-grid",
    wattage: 0,
    efficiency: "N/A",
    warranty: "10 years",
    inStock: true,
    featured: false,
    description: "High-quality UV-resistant solar cables with MC4 connectors. Complete wiring kit for 5kW solar systems.",
    specs: {
      cableType: "Twin Core 4 sq.mm",
      length: "100 meters",
      connectors: "20 pairs MC4",
      rating: "1000V DC / 30A",
      temperature: "-40°C to +90°C",
      certification: "TUV approved"
    },
    benefits: [
      "UV and weather resistant",
      "Low voltage drop",
      "TUV certified quality",
      "10-year warranty"
    ]
  },
  {
    id: 13,
    name: "Complete 3kW Home Solar System",
    brand: "SolarMax Pro",
    price: 125000,
    originalPrice: 150000,
    image: "images/products/system-3kw.jpg",
    category: "systems",
    type: "on-grid",
    wattage: 3000,
    efficiency: "20%",
    warranty: "25 years",
    inStock: true,
    featured: true,
    description: "Turnkey 3kW solar solution perfect for average Indian homes. Includes panels, inverter, mounting, installation, and 25-year comprehensive warranty.",
    specs: {
      panels: "6 x 500W Monocrystalline",
      inverter: "3kW On-Grid",
      mounting: "Rooftop Kit",
      installation: "Full service included",
      monitoring: "WiFi monitoring system",
      subsidy: "Eligible for govt. subsidy"
    },
    benefits: [
      "Complete plug-and-play system",
      "Professional installation included",
      "Government subsidy eligible",
      "Save ₹3,500+ monthly on bills"
    ]
  },
  {
    id: 14,
    name: "Complete 5kW Home Solar System",
    brand: "SolarMax Pro",
    price: 195000,
    originalPrice: 230000,
    image: "images/products/system-5kw.jpg",
    category: "systems",
    type: "on-grid",
    wattage: 5000,
    efficiency: "21%",
    warranty: "25 years",
    inStock: true,
    featured: true,
    description: "Ideal for larger homes with higher energy consumption. Premium components ensure maximum generation and reliability.",
    specs: {
      panels: "10 x 500W Monocrystalline",
      inverter: "5kW On-Grid with WiFi",
      mounting: "Rooftop Kit",
      installation: "Full service included",
      monitoring: "Smart monitoring system",
      subsidy: "Eligible for govt. subsidy"
    },
    benefits: [
      "High-efficiency system",
      "Save ₹6,000+ monthly",
      "5-year payback period",
      "Complete peace of mind"
    ]
  },
  {
    id: 15,
    name: "Complete 10kW Commercial System",
    brand: "PowerGrid Pro",
    price: 375000,
    originalPrice: 450000,
    image: "images/products/system-10kw.jpg",
    category: "systems",
    type: "on-grid",
    wattage: 10000,
    efficiency: "21.5%",
    warranty: "25 years",
    inStock: true,
    featured: false,
    description: "Industrial-grade system for commercial establishments, offices, and factories. Maximize your ROI with premium tier-1 components.",
    specs: {
      panels: "20 x 500W Bifacial",
      inverter: "10kW Three-Phase",
      mounting: "Ground/Rooftop Options",
      installation: "Professional installation",
      monitoring: "Advanced SCADA system",
      warranty: "Comprehensive 25 years"
    },
    benefits: [
      "Reduce operating costs significantly",
      "3-4 year payback period",
      "Tax benefits & depreciation",
      "24/7 technical support"
    ]
  }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
