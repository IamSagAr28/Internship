export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    weight: string;
    image: string;
    description: string;
    features: string[];
    inStock: boolean;
    isBestSeller?: boolean;
    isNew?: boolean;
}

export const categories = [
    {
        id: 'rice',
        name: 'Rice & Grains',
        description: 'Premium organic rice varieties',
        icon: '🌾',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'millets',
        name: 'Millets',
        description: 'Nutritious ancient grains',
        icon: '🌱',
        image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'flours',
        name: 'Flours & Atta',
        description: 'Freshly ground organic flours',
        icon: '🌾',
        image: 'https://images.unsplash.com/photo-1628773822503-930a7eaab9c6?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'oils',
        name: 'Cold-Pressed Oils',
        description: 'Pure wood-pressed oils',
        icon: '🫒',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'pulses',
        name: 'Dal & Pulses',
        description: 'Unpolished organic pulses',
        icon: '🫘',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'sweeteners',
        name: 'Jaggery & Sweeteners',
        description: 'Natural organic sweeteners',
        icon: '🍯',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784bed?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'ready-to-eat',
        name: 'Ready to Eat',
        description: 'Healthy snacks & mixes',
        icon: '🍪',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'wheat',
        name: 'Organic Wheat',
        description: 'Traditional wheat varieties',
        icon: '🌾',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
    }
];

export const products: Product[] = [
    // Rice & Grains
    {
        id: 'rajamudi-rice-unpolished',
        name: 'Organic Rajamudi Rice (Unpolished)',
        category: 'rice',
        price: 250,
        originalPrice: 300,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
        description: 'Premium unpolished Rajamudi rice, known for its rich aroma and nutritional value. Low GI, diabetic-friendly.',
        features: ['100% Organic', 'Unpolished', 'Low Glycemic Index', 'Rich in Fiber', 'Diabetic Friendly'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'rajamudi-rice-semi-polished',
        name: 'Organic Rajamudi Rice (Semi-Polished)',
        category: 'rice',
        price: 230,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&q=80',
        description: 'Semi-polished Rajamudi rice retaining most nutrients with better cooking texture.',
        features: ['100% Organic', 'Semi-Polished', 'Traditional Variety', 'Aromatic'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'navara-rice',
        name: 'Kerala Medicinal Navara Rice',
        category: 'rice',
        price: 350,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80',
        description: 'Rare medicinal rice from Kerala with therapeutic properties. Used in Ayurvedic treatments.',
        features: ['Medicinal Properties', 'Ayurvedic', 'Rare Variety', '100% Organic'],
        inStock: true,
        isNew: true
    },
    {
        id: 'kerala-red-rice',
        name: 'Kerala Red Rice (Unpolished)',
        category: 'rice',
        price: 180,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80',
        description: 'Palakkad Matta rice - unpolished red rice rich in antioxidants.',
        features: ['High in Antioxidants', 'Unpolished', 'Rich in Fiber', 'Traditional'],
        inStock: true
    },
    {
        id: 'brown-rice-sona-masoori',
        name: 'Organic Brown Rice - Sona Masoori',
        category: 'rice',
        price: 160,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=600&q=80',
        description: 'Hand-pounded brown rice with natural nutrients intact.',
        features: ['Hand Pounded', 'Nutrient Rich', 'High Fiber', 'Daily Use'],
        inStock: true
    },
    {
        id: 'idli-rice',
        name: 'Organic Idli Rice',
        category: 'rice',
        price: 140,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1589881133595-c7fa5f8f530f?w=600&q=80',
        description: 'Perfect rice for making soft idlis and dosas.',
        features: ['Perfect for Idli/Dosa', 'Short Grain', '100% Organic'],
        inStock: true
    },

    // Millets
    {
        id: 'foxtail-millet',
        name: 'Navane - Foxtail Millet',
        category: 'millets',
        price: 120,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600&q=80',
        description: 'Protein-rich foxtail millet, great for weight management.',
        features: ['High Protein', 'Gluten Free', 'Rich in Iron', 'Weight Loss Friendly'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'ragi-finger-millet',
        name: 'Finger Millet - Ragi (Whole Grain)',
        category: 'millets',
        price: 100,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1612450638205-c6b0b8b1f1e8?w=600&q=80',
        description: 'Calcium-rich finger millet, excellent for bone health.',
        features: ['High Calcium', 'Rich in Iron', 'Gluten Free', 'Bone Health'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'little-millet',
        name: 'Saame - Little Millet',
        category: 'millets',
        price: 110,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1607672632458-9eb56696346b?w=600&q=80',
        description: 'Low GI millet perfect for diabetics.',
        features: ['Low Glycemic Index', 'High Fiber', 'Gluten Free', 'Diabetic Friendly'],
        inStock: true
    },
    {
        id: 'kodo-millet',
        name: 'Harka - Kodo Millet',
        category: 'millets',
        price: 115,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1621943259681-3328c5104fd0?w=600&q=80',
        description: 'Easily digestible millet with high antioxidant content.',
        features: ['Easy to Digest', 'High Antioxidants', 'Gluten Free'],
        inStock: true
    },
    {
        id: 'barnyard-millet',
        name: 'Oodalu - Barnyard Millet',
        category: 'millets',
        price: 125,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1625869016774-3a92be2ae2cd?w=600&q=80',
        description: 'Fastest cooking millet, rich in fiber and minerals.',
        features: ['Quick Cooking', 'High Fiber', 'Rich in Minerals', 'Gluten Free'],
        inStock: true
    },
    {
        id: 'jowar-sorghum',
        name: 'Organic Jowar - Sorghum',
        category: 'millets',
        price: 95,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80',
        description: 'High protein sorghum, great for making rotis.',
        features: ['High Protein', 'Gluten Free', 'Rich in Iron', 'Traditional'],
        inStock: true
    },

    // Flours & Atta
    {
        id: 'khapli-wheat-flour',
        name: 'Organic Khapli Wheat Flour',
        category: 'flours',
        price: 140,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
        description: 'Ancient wheat variety with 50% higher fiber and 50% lower gluten.',
        features: ['50% High Fiber', '50% Low Gluten', 'Ancient Grain', 'Diabetic Friendly'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'rajamudi-rice-flour',
        name: 'Rajamudi Rice Flour',
        category: 'flours',
        price: 180,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1595855759920-86d1d3f87a8e?w=600&q=80',
        description: 'Fine flour made from organic Rajamudi rice.',
        features: ['Gluten Free', 'Made from Rajamudi Rice', 'Versatile'],
        inStock: true
    },
    {
        id: 'ragi-flour',
        name: 'Finger Millet Flour - Ragi Flour',
        category: 'flours',
        price: 90,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1628776878049-d4c79dc0a063?w=600&q=80',
        description: 'Nutritious ragi flour for porridge, rotis, and baking.',
        features: ['High Calcium', 'Gluten Free', 'Rich in Iron', 'Baby Food'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'multigrain-atta',
        name: 'Organic Multigrain Atta (12 Grains)',
        category: 'flours',
        price: 160,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&q=80',
        description: 'Power-packed flour blend of 12 nutritious grains.',
        features: ['12 Grains Blend', 'High Fiber', 'Protein Rich', 'Wholesome'],
        inStock: true
    },
    {
        id: 'sharbati-wheat-flour',
        name: 'Organic Sharbati Wheat Flour',
        category: 'flours',
        price: 120,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1608938838154-a3f635570dad?w=600&q=80',
        description: 'Premium quality Sharbati wheat flour for soft rotis.',
        features: ['Premium Quality', 'Soft Rotis', 'Traditional', 'Daily Use'],
        inStock: true
    },

    // Cold-Pressed Oils
    {
        id: 'coconut-oil',
        name: 'Organic Cold-Pressed Coconut Oil',
        category: 'oils',
        price: 450,
        weight: '1L',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
        description: '100% pure coconut oil extracted using traditional wood-pressed method.',
        features: ['Wood Pressed', 'No Chemicals', 'Pure & Natural', 'Multipurpose'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'groundnut-oil',
        name: 'Organic Cold-Pressed Groundnut Oil',
        category: 'oils',
        price: 420,
        weight: '1L',
        image: 'https://images.unsplash.com/photo-1608632326989-69e6ba5c0eb6?w=600&q=80',
        description: 'Kachi Ghani groundnut oil with natural aroma and taste.',
        features: ['Kachi Ghani', 'High Smoke Point', 'Heart Healthy', 'Aromatic'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'sesame-oil',
        name: 'Organic Cold-Pressed Sesame Oil',
        category: 'oils',
        price: 380,
        weight: '500ml',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80',
        description: 'Traditional til oil rich in antioxidants.',
        features: ['Rich in Antioxidants', 'Traditional', 'Medicinal Properties'],
        inStock: true
    },

    // Dal & Pulses
    {
        id: 'toor-dal',
        name: 'Organic Toor Dal (Unpolished)',
        category: 'pulses',
        price: 180,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1599909533879-9f17d5e4c711?w=600&q=80',
        description: 'Unpolished arhar dal high in protein and fiber.',
        features: ['Unpolished', 'High Protein', 'Rich in Fiber', 'Certified Organic'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'moong-dal',
        name: 'Organic Moong Dal (Split Green Gram)',
        category: 'pulses',
        price: 170,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1607969021045-5a5c7728c9ed?w=600&q=80',
        description: 'Skinless split green gram, easy to digest.',
        features: ['Easy to Digest', 'High Protein', 'Low Fat', 'Daily Use'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'urad-dal',
        name: 'Organic Urad Whole (Black Gram)',
        category: 'pulses',
        price: 160,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1596956836081-2ccb04b4e3d7?w=600&q=80',
        description: 'Whole black gram rich in protein and minerals.',
        features: ['Protein Rich', 'Whole Grain', 'Unpolished', 'Traditional'],
        inStock: true
    },
    {
        id: 'channa-dal',
        name: 'Organic Channa Dal (Split Bengal Gram)',
        category: 'pulses',
        price: 150,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1601004600093-82b71190a12d?w=600&q=80',
        description: 'Split Bengal gram high in protein and fiber.',
        features: ['High Protein', 'Rich in Fiber', 'Versatile', 'Daily Use'],
        inStock: true
    },

    // Jaggery & Sweeteners
    {
        id: 'powder-jaggery',
        name: 'Organic Powder Jaggery - Dark Brown',
        category: 'sweeteners',
        price: 120,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784bed?w=600&q=80',
        description: 'Sulphate-free dark brown jaggery powder.',
        features: ['Sulphate Free', 'Natural Sweetener', 'Rich in Iron', 'Unrefined'],
        inStock: true,
        isBestSeller: true
    },
    {
        id: 'organic-honey',
        name: 'Natural Multifloral Honey',
        category: 'sweeteners',
        price: 280,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784bed?w=600&q=80',
        description: 'Pure multifloral honey directly from beekeepers.',
        features: ['100% Pure', 'No Additives', 'Natural', 'Raw Honey'],
        inStock: true,
        isNew: true
    },

    // Ready to Eat
    {
        id: 'dink-nutribites',
        name: 'Rajamudi Dink Nutribites',
        category: 'ready-to-eat',
        price: 350,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=80',
        description: 'Dry fruits & seeds ladoo with pumpkin seeds, pistachios, walnuts, and dates.',
        features: ['No Sugar', 'No Preservatives', 'Natural', 'Nutritional Powerhouse'],
        inStock: true,
        isNew: true
    },
    {
        id: 'rajamudi-poha',
        name: 'Red Rice Poha (Rajamudi Avalakki)',
        category: 'ready-to-eat',
        price: 110,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80',
        description: 'Healthy red rice flakes made from Rajamudi rice.',
        features: ['Nutritious', 'Quick Breakfast', 'Low GI', 'Traditional'],
        inStock: true
    },

    // Wheat
    {
        id: 'khapli-wheat',
        name: 'Organic Khapli Wheat (Jave Godhi)',
        category: 'wheat',
        price: 130,
        weight: '1kg',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80',
        description: 'Whole Khapli wheat grains for home milling.',
        features: ['Ancient Grain', 'Low Gluten', 'High Fiber', 'Diabetic Friendly'],
        inStock: true
    },
    {
        id: 'khapli-dalia',
        name: 'Organic Khapli Wheat Dalia (Rava)',
        category: 'wheat',
        price: 120,
        weight: '500g',
        image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=600&q=80',
        description: 'Broken wheat from Khapli wheat variety.',
        features: ['Quick Cooking', 'High Fiber', 'Wholesome', 'Versatile'],
        inStock: true
    }
];

export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getNewProducts = () => products.filter(p => p.isNew);
export const getProductsByCategory = (categoryId: string) =>
    products.filter(p => p.category === categoryId);
export const getProductById = (id: string) =>
    products.find(p => p.id === id);
