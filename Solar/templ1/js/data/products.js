// Product Database for Solar Panels
const products = [
  {
    id: 1,
    name: "SolarMax Pro 400W",
    wattage: 400,
    efficiency: 21.5,
    warranty: 25,
    price: 299.99,
    dimensions: {
      width: 1.016,
      height: 1.692,
      depth: 0.035
    },
    description: "High-efficiency monocrystalline solar panel perfect for residential installations",
    features: [
      "21.5% module efficiency",
      "25-year linear power warranty",
      "Advanced cell technology",
      "Weather-resistant design",
      "Easy installation"
    ],
    color: { r: 0.1, g: 0.2, b: 0.4 }
  },
  {
    id: 2,
    name: "EcoPanel 350W",
    wattage: 350,
    efficiency: 19.8,
    warranty: 25,
    price: 249.99,
    dimensions: {
      width: 0.992,
      height: 1.650,
      depth: 0.035
    },
    description: "Reliable and affordable solar solution for homes and small businesses",
    features: [
      "19.8% module efficiency",
      "25-year linear power warranty",
      "Excellent low-light performance",
      "Durable aluminum frame",
      "Certified quality"
    ],
    color: { r: 0.05, g: 0.15, b: 0.3 }
  },
  {
    id: 3,
    name: "PowerStation 500W",
    wattage: 500,
    efficiency: 22.8,
    warranty: 30,
    price: 399.99,
    dimensions: {
      width: 1.134,
      height: 1.772,
      depth: 0.035
    },
    description: "Premium high-output solar panel for maximum energy production",
    features: [
      "22.8% module efficiency",
      "30-year linear power warranty",
      "Bifacial technology",
      "Marine-grade aluminum",
      "Smart junction box"
    ],
    color: { r: 0.15, g: 0.25, b: 0.5 }
  },
  {
    id: 4,
    name: "SunHarvest 300W",
    wattage: 300,
    efficiency: 18.5,
    warranty: 20,
    price: 199.99,
    dimensions: {
      width: 0.992,
      height: 1.640,
      depth: 0.035
    },
    description: "Entry-level solar panel with excellent value for money",
    features: [
      "18.5% module efficiency",
      "20-year linear power warranty",
      "Polycrystalline cells",
      "Budget-friendly",
      "Proven reliability"
    ],
    color: { r: 0.08, g: 0.18, b: 0.35 }
  },
  {
    id: 5,
    name: "UltraCell 450W",
    wattage: 450,
    efficiency: 21.2,
    warranty: 25,
    price: 329.99,
    dimensions: {
      width: 1.048,
      height: 1.724,
      depth: 0.035
    },
    description: "Advanced solar panel with optimized performance in all conditions",
    features: [
      "21.2% module efficiency",
      "25-year linear power warranty",
      "PERC cell technology",
      "Enhanced durability",
      "Temperature coefficient optimized"
    ],
    color: { r: 0.12, g: 0.22, b: 0.45 }
  },
  {
    id: 6,
    name: "SolarElite 550W",
    wattage: 550,
    efficiency: 23.1,
    warranty: 30,
    price: 449.99,
    dimensions: {
      width: 1.134,
      height: 1.772,
      depth: 0.035
    },
    description: "Top-tier solar panel for commercial and high-demand applications",
    features: [
      "23.1% module efficiency",
      "30-year linear power warranty",
      "Half-cut cell design",
      "Superior shade tolerance",
      "Industry-leading performance"
    ],
    color: { r: 0.18, g: 0.28, b: 0.55 }
  }
];

// Get product by ID
function getProductById(id) {
  return products.find(product => product.id === id);
}

// Get all products
function getAllProducts() {
  return products;
}

// Calculate system size based on monthly bill
function calculateSystemSize(monthlyBill) {
  // Assuming $0.12 per kWh average
  const kwhPerMonth = monthlyBill / 0.12;
  const kwhPerDay = kwhPerMonth / 30;
  // Assuming 5 peak sun hours per day
  const systemSizeKw = kwhPerDay / 5;
  return systemSizeKw;
}

// Calculate number of panels needed
function calculatePanelsNeeded(systemSizeKw, panelWattage = 400) {
  const systemSizeWatts = systemSizeKw * 1000;
  return Math.ceil(systemSizeWatts / panelWattage);
}

// Calculate savings
function calculateSavings(monthlyBill, systemSizeKw) {
  // Assuming 100% offset
  const annualSavings = monthlyBill * 12;
  const twentyFiveYearSavings = annualSavings * 25;
  const systemCost = systemSizeKw * 2500; // $2.50 per watt average
  const paybackPeriod = systemCost / annualSavings;
  
  return {
    annualSavings,
    twentyFiveYearSavings,
    systemCost,
    paybackPeriod: Math.round(paybackPeriod * 10) / 10
  };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    products,
    getProductById,
    getAllProducts,
    calculateSystemSize,
    calculatePanelsNeeded,
    calculateSavings
  };
}
