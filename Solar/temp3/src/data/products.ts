import { Product } from '@/types/product';

export const products: Product[] = [
  // ============ SOLAR PANELS ============
  {
    id: 'sp-adani-dcr-550',
    name: 'Adani DCR Solar Panel 550W',
    price: 14575,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    category: 'Solar Panels',
    type: 'DCR',
    brand: 'Adani',
    wattage: 550,
    efficiency: 21,
    warranty: 25,
    description: 'High-efficiency Adani DCR solar panels. Perfect for residential and commercial installations requiring DCR compliance.',
    benefits: ['DCR Compliant', 'High Efficiency', 'Superior Performance', 'Long Lifespan'],
    specifications: { 'Cell Type': 'DCR Mono', 'Power Output': '550W', 'Price per Watt': '₹26.5' }
  },
  {
    id: 'sp-waaree-dcr-540',
    name: 'Waaree DCR Solar Panel 540W',
    price: 14742,
    image: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727?w=800&q=80',
    category: 'Solar Panels',
    type: 'DCR',
    brand: 'Waaree',
    wattage: 540,
    efficiency: 21,
    warranty: 25,
    description: 'Waaree DCR solar panels. Reliable and robust performance for domestic content requirement projects.',
    benefits: ['DCR Compliant', 'Reliable Performance', 'Cost-Effective Solution', 'Proven Technology'],
    specifications: { 'Cell Type': 'DCR Mono', 'Power Output': '540W', 'Price per Watt': '₹27.3' }
  },
  {
    id: 'sp-adani-nondcr-625',
    name: 'Adani NON-DCR Solar Panel 625W',
    price: 11250,
    image: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?w=800&q=80',
    category: 'Solar Panels',
    type: 'NON-DCR',
    brand: 'Adani',
    wattage: 625,
    efficiency: 22,
    warranty: 25,
    description: 'High-wattage Adani NON-DCR panels for maximum energy generation.',
    benefits: ['High Wattage', 'Better Light Absorption', 'Reduced Heat Loss', 'Higher Energy Yield'],
    specifications: { 'Cell Type': 'Non-DCR Mono', 'Power Output': '625W', 'Price per Watt': '₹18' }
  },
  {
    id: 'sp-waaree-nondcr-590',
    name: 'Waaree NON-DCR Solar Panel 590W',
    price: 10620,
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
    category: 'Solar Panels',
    type: 'NON-DCR',
    brand: 'Waaree',
    wattage: 590,
    efficiency: 21.5,
    warranty: 25,
    description: 'Waaree NON-DCR solar panels. High efficiency and durability.',
    benefits: ['High Efficiency', 'Premium Durability', 'Excellent Value', 'Robust Construction'],
    specifications: { 'Cell Type': 'Non-DCR Mono', 'Power Output': '590W', 'Price per Watt': '₹18' }
  },
  {
    id: 'sp-sova-nondcr-550',
    name: 'Sova NON-DCR Solar Panel 550W',
    price: 8800,
    image: 'https://images.unsplash.com/photo-1614366502473-e54666693b44?w=800&q=80',
    category: 'Solar Panels',
    type: 'NON-DCR',
    brand: 'Sova',
    wattage: 550,
    efficiency: 20,
    warranty: 25,
    description: 'Sova NON-DCR solar panels. Cost-effective and reliable.',
    benefits: ['Cost-Effective', 'Reliable', 'Good Warranty', 'Value for Money'],
    specifications: { 'Cell Type': 'Non-DCR Mono', 'Power Output': '550W', 'Price per Watt': '₹16' }
  },
  {
    id: 'sp-pahal-dcr-560',
    name: 'Pahal DCR Solar Panel 560W',
    price: 14280,
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80',
    category: 'Solar Panels',
    type: 'DCR',
    brand: 'Pahal',
    wattage: 560,
    efficiency: 21,
    warranty: 25,
    description: 'High wattage Pahal DCR solar panels.',
    benefits: ['DCR Compliant', 'High Capacity', 'Robust Design', 'Reliable output'],
    specifications: { 'Cell Type': 'DCR Mono', 'Power Output': '560W', 'Price per Watt': '₹25.5' }
  },

  // ============ SOLAR INVERTERS ============
  {
    id: 'si-growatt-3kw',
    name: 'Growatt 3kW On-Grid Inverter',
    price: 19577,
    image: 'https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?w=800&q=80',
    category: 'Solar Inverters',
    type: 'On-Grid 1-Phase',
    brand: 'Growatt',
    wattage: 3000,
    efficiency: 98,
    warranty: 5,
    description: 'Growatt 3kW single-phase on-grid inverter. High efficiency and smart monitoring.',
    benefits: ['High Efficiency', 'Smart Monitoring', 'Compact Design', 'Reliable'],
    specifications: { 'Type': 'On-Grid', 'Capacity': '3 kW', 'Phase': 'Single Phase', 'Brand': 'Growatt' }
  },
  {
    id: 'si-polycab-5kw',
    name: 'Polycab 5kW On-Grid Inverter',
    price: 40000,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    category: 'Solar Inverters',
    type: 'On-Grid 1-Phase',
    brand: 'Polycab',
    wattage: 5000,
    efficiency: 98.5,
    warranty: 5,
    description: 'Polycab 5kW single-phase on-grid inverter. Built for durability and performance.',
    benefits: ['Durable', 'High Performance', 'Trusted Brand', 'Easy Installation'],
    specifications: { 'Type': 'On-Grid', 'Capacity': '5 kW', 'Phase': 'Single Phase', 'Brand': 'Polycab' }
  },
  {
    id: 'si-ksolar-10kw',
    name: 'K-Solar 10kW On-Grid Inverter',
    price: 63280,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    category: 'Solar Inverters',
    type: 'On-Grid 3-Phase',
    brand: 'k-solar',
    wattage: 10000,
    efficiency: 98.6,
    warranty: 5,
    description: 'K-Solar 10kW three-phase on-grid inverter. Ideal for larger residential or commercial setups.',
    benefits: ['Three Phase Support', 'High Power Output', 'Robust', 'Efficient'],
    specifications: { 'Type': 'On-Grid', 'Capacity': '10 kW', 'Phase': 'Three Phase', 'Brand': 'k-solar' }
  },
  {
    id: 'si-havells-20kw',
    name: 'Havells 20kW On-Grid Inverter',
    price: 130842,
    image: 'https://images.unsplash.com/photo-1634412115855-46264464c6b0?w=800&q=80',
    category: 'Solar Inverters',
    type: 'On-Grid 3-Phase',
    brand: 'Havells',
    wattage: 20000,
    efficiency: 98.8,
    warranty: 5,
    description: 'Havells 20kW three-phase on-grid inverter. Premium quality for commercial applications.',
    benefits: ['Commercial Grade', 'Premium Quality', 'High Reliability', 'Advanced Features'],
    specifications: { 'Type': 'On-Grid', 'Capacity': '20 kW', 'Phase': 'Three Phase', 'Brand': 'Havells' }
  },

  // ============ COMPLETE SOLAR SYSTEMS ============
  {
    id: 'sys-on-grid-dcr-3kw',
    name: '3kW On-Grid Solar System (DCR)',
    price: 170000,
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
    category: 'Complete Systems',
    type: 'On-Grid DCR',
    brand: 'Kriish Solar Energy PVT. LTD',
    wattage: 3000,
    efficiency: 98,
    warranty: 5,
    description: 'Complete 3kW On-Grid Solar System with Adani DCR Panels. Inclusive of net metering & structure.',
    benefits: ['Net Metering Inclusive', 'Structure Inclusive', 'DCR Panels', 'Turnkey Solution'],
    specifications: { 'Load': '3 KW', 'Phase': '1-Phase', 'Panels': 'Adani DCR', 'Inverter': 'Ksolare/Polycab/Eastman' }
  },
  {
    id: 'sys-on-grid-dcr-5kw-3ph',
    name: '5kW On-Grid Solar System (DCR) - 3 Phase',
    price: 276800,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
    category: 'Complete Systems',
    type: 'On-Grid DCR',
    brand: 'Kriish Solar Energy PVT. LTD',
    wattage: 5000,
    efficiency: 98,
    warranty: 5,
    description: 'Complete 5kW On-Grid Solar System with Adani DCR Panels. Three phase connection.',
    benefits: ['Net Metering Inclusive', 'Structure Inclusive', 'Turnkey Solution', 'Hassle-Free'],
    specifications: { 'Load': '5 KW', 'Phase': '3-Phase', 'Panels': 'Adani DCR', 'Inverter': 'Ksolare/Polycab/Eastman' }
  },
  {
    id: 'sys-on-grid-dcr-10kw-3ph',
    name: '10kW On-Grid Solar System (DCR) - 3 Phase',
    price: 505000,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
    category: 'Complete Systems',
    type: 'On-Grid DCR',
    brand: 'Kriish Solar Energy PVT. LTD',
    wattage: 10000,
    efficiency: 98,
    warranty: 5,
    description: 'Complete 10kW On-Grid Solar System with Adani DCR Panels.',
    benefits: ['Net Metering Inclusive', 'Structure Inclusive', 'Turnkey Solution', 'Hassle-Free'],
    specifications: { 'Load': '10 KW', 'Phase': '3-Phase', 'Panels': 'Adani DCR', 'Inverter': 'Ksolare/Polycab/Eastman' }
  },
  {
    id: 'sys-on-grid-nondcr-10kw-3ph',
    name: '10kW On-Grid Solar System (NON-DCR) - 3 Phase',
    price: 470000,
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800&q=80',
    category: 'Complete Systems',
    type: 'On-Grid NON-DCR',
    brand: 'Kriish Solar Energy PVT. LTD',
    wattage: 10000,
    efficiency: 98,
    warranty: 5,
    description: 'Complete 10kW 3-Phase On-Grid Solar System with Non-DCR Panels.',
    benefits: ['High Capacity', '3-Phase Support', 'Net Metering Inclusive', 'Structure Inclusive'],
    specifications: { 'Load': '10 KW', 'Phase': '3-Phase', 'Panels': 'Non-DCR', 'Inverter': 'Ksolare/Polycab/Eastman' }
  },
  {
    id: 'sys-on-grid-nondcr-20kw-3ph',
    name: '20kW On-Grid Solar System (NON-DCR) - 3 Phase',
    price: 915000,
    image: 'https://images.unsplash.com/photo-1509390144987-f6a1c8b4a3e1?w=800&q=80',
    category: 'Complete Systems',
    type: 'On-Grid NON-DCR',
    brand: 'Kriish Solar Energy PVT. LTD',
    wattage: 20000,
    efficiency: 98,
    warranty: 5,
    description: 'Complete 20kW 3-Phase On-Grid Solar System with Non-DCR Panels.',
    benefits: ['Commercial Ready', '3-Phase Support', 'Net Metering Inclusive', 'Structure Inclusive'],
    specifications: { 'Load': '20 KW', 'Phase': '3-Phase', 'Panels': 'Non-DCR', 'Inverter': 'Ksolare/Polycab/Eastman' }
  },

  // ============ SOLAR BATTERIES / STORAGE ============
  {
    id: 'sb-001',
    name: 'Lithium-Ion Battery 10kWh',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
    category: 'Solar Batteries',
    type: 'Lithium-Ion',
    brand: 'Kriish Solar Energy PVT. LTD',
    warranty: 10,
    description: 'Premium lithium-ion batteries with long cycle life, fast charging, and high depth of discharge.',
    benefits: ['Long Life 10+ Years', 'Fast Charging', 'High DoD 90%+', 'Compact & Lightweight'],
    specifications: { 'Chemistry': 'LiFePO4', 'Capacity': '10 kWh', 'Voltage': '48V' }
  },

  // ============ MOUNTING STRUCTURES ============
  {
    id: 'ms-001',
    name: 'Rooftop Mounting Frame - Tilted',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800&q=80',
    category: 'Mounting Structures',
    type: 'Rooftop Tilted',
    brand: 'Kriish Solar Energy PVT. LTD',
    warranty: 25,
    description: 'Galvanized steel mounting structures for tilted rooftop installations.',
    benefits: ['Tilted Roof Optimized', 'Corrosion Resistant', 'Easy Installation', 'Wind Load Certified'],
    specifications: { 'Material': 'Hot-Dip Galvanized Steel', 'Tilt Angle': '10-30° Adjustable' }
  },

  // ============ ACCESSORIES ============
  {
    id: 'ac-002',
    name: 'MPPT Solar Charge Controller',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
    category: 'Accessories',
    type: 'MPPT Controller',
    brand: 'Kriish Solar Energy PVT. LTD',
    warranty: 5,
    description: 'Maximum Power Point Tracking controllers for optimal energy harvest.',
    benefits: ['MPPT Technology', '20-30% More Efficient', 'Smart Tracking', 'Advanced Monitoring'],
    specifications: { 'Type': 'MPPT', 'Current Rating': '60A', 'System Voltage': '12V/24V/48V Auto' }
  },

  // ============ SERVICES ============
  {
    id: 'sv-001',
    name: 'Solar Installation & Commissioning',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    category: 'Services',
    type: 'Installation',
    brand: 'Kriish Solar Energy PVT. LTD',
    warranty: 5,
    description: 'Professional end-to-end solar installation and commissioning services.',
    benefits: ['Certified Engineers', 'Complete Installation', 'System Testing', 'Documentation Support'],
    specifications: { 'Service Type': 'Turnkey Installation', 'Duration': '3-7 Days' }
  }
];

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getCategories = (): string[] => {
  const categories = products.map(product => product.category);
  return Array.from(new Set(categories));
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product =>
    ['sp-adani-dcr-550', 'si-polycab-5kw', 'sys-on-grid-dcr-5kw-3ph', 'sys-on-grid-nondcr-10kw-3ph', 'sv-001'].includes(product.id)
  );
};
