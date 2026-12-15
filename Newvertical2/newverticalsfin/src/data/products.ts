import slidingWindowImg from "@/assets/product-sliding-window.jpg";
import casementWindowImg from "@/assets/product-casement-window.jpg";
import fixedWindowImg from "@/assets/product-fixed-window.jpg";
import bayWindowImg from "@/assets/product-bay-window.jpg";
import slidingDoorImg from "@/assets/product-sliding-door.jpg";
import casementDoorImg from "@/assets/product-casement-door.jpg";
import ventilatorLocalImg from "@/assets/bathroom-louver-upvc-window-1.jpg";
import toiletDoorImg from "@/assets/UPVC Toilet Doors.jpg";
import baffleImg from "@/assets/product-baffle.png";
import baffleCeilingImg from "@/assets/product-baffle-ceiling.png";
import soffitImg from "@/assets/product-soffit.png";
import soffitExteriorImg from "@/assets/product-soffit-exterior.png";
import wpeImg from "@/assets/product-wpe.png";
import wpeCladdingImg from "@/assets/product-wpe-cladding.png";
import aluminiumImg from "@/assets/product-aluminium.png";
import aluminiumSlidingDoorImg from "@/assets/product-aluminium-sliding-door.png";
import aluminiumCasementWindowImg from "@/assets/product-aluminium-casement-window.png";
import aluminiumCasementDoorImg from "@/assets/product-aluminium-casement-door.png";
import aluminiumBayImg from "@/assets/product-aluminium-bay-window.png";
import aluminiumArchImg from "@/assets/product-aluminium-arch-window.png";
import aluminiumTopHungImg from "@/assets/product-aluminium-top-hung.png";
import aluminiumGeorgianBarImg from "@/assets/product-aluminium-georgian-bar.png";
import aluminiumFrenchWindowImg from "@/assets/product-aluminium-french-window.png";
import aluminiumVillaSeriesImg from "@/assets/product-aluminium-villa-series.png";

export interface Product {
    id: string;
    title: string;
    description: string;
    image: string;
    features: string[];
    isUPVC: boolean;
    detailedDescription?: string;
    technicalSpecs?: {
        label: string;
        value: string;
    }[];
    advantages?: string[];
    configurations?: string[];
}

export const productsData: { [key: string]: Product[] } = {
    windows: [
        {
            id: "upvcslidingwindows",
            title: "UPVC Sliding Windows",
            description: "Space-saving sliding mechanism perfect for balconies and modern interiors.",
            image: slidingWindowImg,
            features: ["Smooth sliding operation", "Space-efficient design", "Mosquito mesh available", "Multi-point locking system"],
            isUPVC: true,
            detailedDescription: "Inventa Sliding uPVC Windows feature horizontal sashes with rollers for swift sideways movement. Ideal for space-saving, providing up to 66% opening and panoramic views. Designed with maximum reinforcement space for large windows and enhanced strength with wind resistance booster bars.",
            technicalSpecs: [
                { label: "Window Size (Min)", value: "900 x 450 mm" },
                { label: "Window Size (Max)", value: "2400 x 2400 mm" },
                { label: "Sash Size (Min)", value: "450 x 450 mm" },
                { label: "Sash Size (Max)", value: "1200 x 2400 mm" }
            ],
            advantages: [
                "Maximum reinforcement space for large windows",
                "Minimum air leakage preventing dust and noise",
                "Wind resistance booster bars for high-rise buildings",
                "Smooth gliding mechanism with heavy-duty rollers"
            ],
            configurations: ["2-track 2-shutter", "3-track 3-shutter", "2.5 track with mesh"]
        },
        {
            id: "upvccasementwindows",
            title: "UPVC Casement Windows",
            description: "Traditional outward-opening design with maximum ventilation and easy cleaning.",
            image: casementWindowImg,
            features: ["180° opening capability", "Superior air circulation", "Easy to clean from inside", "Friction stay mechanism"],
            isUPVC: true,
            detailedDescription: "Inventa Casement uPVC Windows are designed for high strength with twin gasket sealing and multi-point locks for superior thermal and acoustic performance. They are excellent for rooms facing noisy streets and support large fixed glass for better views.",
            technicalSpecs: [
                { label: "Window Size (Min)", value: "1350 x 900 mm" },
                { label: "Window Size (Max)", value: "4100 x 2400 mm" },
                { label: "Sash Size (Min)", value: "450 x 450 mm" },
                { label: "Sash Size (Max)", value: "850 x 1800 mm" }
            ],
            advantages: [
                "Superior acoustic performance for noisy areas",
                "High wind load resistance with external strengthening bars",
                "Airtight sealing against rain and dust",
                "100% opening for maximum ventilation"
            ],
            configurations: ["Fixed", "Side-hung", "Top-hung (Awning)", "French Casement"]
        },
        {
            id: "upvcfixedwindows",
            title: "UPVC Fixed Windows",
            description: "Non-opening windows ideal for areas requiring only natural light.",
            image: fixedWindowImg,
            features: ["Maximum glass area", "Excellent thermal insulation", "No moving parts to maintain", "Perfect for high-rise buildings"],
            isUPVC: true,
            detailedDescription: "UPVC Fixed Windows are designed for maximum light and thermal efficiency. Since they don't open, they offer the best possible sealing against elements and are virtually maintenance-free. Ideal for large glass facades and high-rise units.",
            technicalSpecs: [
                { label: "Profile Width", value: "60mm to 112mm" },
                { label: "Glass Thickness", value: "4mm to 24mm" },
                { label: "Max Size", value: "3000 x 3000 mm (structural dependent)" }
            ],
            advantages: [
                "Perfect for large panoramic views",
                "Zero air and water leakage",
                "Highest energy efficiency",
                "Cost-effective solution for natural lighting"
            ]
        },
        {
            id: "upvcbaywindows",
            title: "UPVC Bay Windows",
            description: "Elegant projecting windows that add architectural interest and space.",
            image: bayWindowImg,
            features: ["Panoramic views", "Increases room space", "Multiple configuration options", "Premium aesthetic appeal"],
            isUPVC: true,
            detailedDescription: "UPVC Bay Windows create a sense of space and provide a panoramic view of the outdoors. They combine multiple window units at angles, creating a beautiful architectural feature both inside and outside.",
            technicalSpecs: [
                { label: "Standard Angles", value: "90°, 135°, 150°" },
                { label: "Reinforcement", value: "Heavy-duty steel bay poles" }
            ],
            advantages: [
                "Increases indoor space and natural light",
                "Adds significant value to the property",
                "Excellent ventilation from multiple angles",
                "Versatile design configurations"
            ]
        },
    ],
    doors: [
        {
            id: "upvcslidingdoors",
            title: "UPVC Sliding Doors",
            description: "Contemporary sliding doors perfect for patios and balcony access.",
            image: slidingDoorImg,
            features: ["Smooth gliding mechanism", "Heavy-duty rollers", "Multiple track options", "Weather-sealed construction"],
            isUPVC: true,
            detailedDescription: "Inventa Sliding uPVC Doors are ideal for replacing wall sides with large openings. They provide a seamless transition to balconies or gardens and can handle much larger openings than casement doors.",
            technicalSpecs: [
                { label: "Door Size (Min)", value: "1350 x 450 mm" },
                { label: "Door Size (Max)", value: "3600 x 2400 mm" },
                { label: "Sash Size (Min)", value: "450 x 450 mm" },
                { label: "Sash Size (Max)", value: "1200 x 2400 mm" }
            ],
            advantages: [
                "Space-saving sideways operation",
                "Large glass areas for panoramic views",
                "High wind load resistance on interlock sections",
                "Smooth operation with multi-track flexibility"
            ],
            configurations: ["2-track 2-shutter", "3-track 3-shutter", "3-track 6-shutter"]
        },
        {
            id: "upvccasementdoors",
            title: "UPVC Casement Doors",
            description: "Sturdy hinged doors suitable for main entrances and room partitions.",
            image: casementDoorImg,
            features: ["Multi-point locking", "Steel reinforced frame", "Wide opening access", "Premium handle options"],
            isUPVC: true,
            detailedDescription: "Inventa Casement uPVC Doors offer unmatched security and weather resistance. With multi-point locking systems and twin gasket seals, they provide superior insulation and protection for main entrances.",
            technicalSpecs: [
                { label: "Profile Depth", value: "60mm" },
                { label: "Locking", value: "Multi-point Security Lock" },
                { label: "Glass Support", value: "Up to 32mm DGU" }
            ],
            advantages: [
                "Enhanced security with multi-point locking",
                "100% opening for wide access",
                "Superior weather sealing and insulation",
                "Heavy-duty hardware for longevity"
            ],
            configurations: ["Single Sash", "Double Sash (French Doors)", "Open-in / Open-out"]
        },
        {
            id: "upvctoiletdoors",
            title: "UPVC Toilet Doors",
            description: "Water-resistant doors designed specifically for bathroom applications.",
            image: toiletDoorImg,
            features: ["100% water resistant", "Privacy glass options", "Ventilator integration", "Compact design"],
            isUPVC: true,
            detailedDescription: "Specifically engineered for humid environments, our uPVC Toilet Doors are 100% water-resistant and termite-proof. They won't warp or rot like wooden doors and are virtually maintenance free.",
            technicalSpecs: [
                { label: "Material", value: "High-grade Multi-chambered uPVC" },
                { label: "Infill", value: "Privacy Glass / Solid Panel" }
            ],
            advantages: [
                "100% waterproof and moisture resistant",
                "Termite and pest proof",
                "Zero maintenance required",
                "Available with integrated louvers for ventilation"
            ]
        },
    ],
    ventilators: [
        {
            id: "upvctoiletventilators",
            title: "UPVC Toilet Ventilators",
            description: "Louver-style ventilators for bathrooms and utility areas.",
            image: ventilatorLocalImg,
            features: ["Adjustable louvers", "Water ingress prevention", "Continuous air flow", "Exhaust fan provision"],
            isUPVC: true,
            detailedDescription: "Our uPVC ventilators are essential for air circulation in bathrooms and kitchens. Designed with angled louvers or top-hung sashes, they ensure privacy while allowing continuous airflow.",
            technicalSpecs: [
                { label: "Type", value: "Louvered / Top-hung" },
                { label: "Mesh Option", value: "Integrated Mosquito Mesh" }
            ],
            advantages: [
                "Promotes continuous cross ventilation",
                "Prevents moisture and odor buildup",
                "Modern louvered design for privacy",
                "Durable and weather resistant"
            ]
        },
    ],
    baffle: [
        {
            id: "upvcbafflefacade",
            title: "PROMINANCE UPVC BAFFLE SYSTEM FOR FACADE",
            description: "Architectural vertical baffle system designed for building facades, offering modern aesthetics and sun shading.",
            image: baffleImg,
            features: ["Sun shading", "Modern aesthetic", "Weather resistant", "Low maintenance"],
            isUPVC: true,
            detailedDescription: "Prominance Baffle Systems for Facades provide solar shading and a striking architectural appearance. They are highly resistant to UV rays and extreme weather conditions, ideal for commercial facades.",
            technicalSpecs: [
                { label: "Certification", value: "BSI-UK & SKZ-Germany" },
                { label: "UV Resistance", value: "High Ultraviolet Stabilization" }
            ],
            advantages: [
                "Effective sun shading for building interiors",
                "Enhanced architectural aesthetics",
                "Weatherproof and UV stabilized",
                "Easy modular installation"
            ]
        },
        {
            id: "upvcbaffleceiling",
            title: "PROMINANCE UPVC BAFFLE SYSTEM FOR CEILING",
            description: "Linear ceiling baffle system that enhances interior acoustics and visual depth.",
            image: baffleCeilingImg,
            features: ["Acoustic control", "Conceals services", "Linear design", "Easy installation"],
            isUPVC: true,
            detailedDescription: "The Uniceil Baffle Ceiling System is a modular solution that transforms interior spaces. It provides excellent acoustic control and allows for the seamless concealment of ceiling services.",
            technicalSpecs: [
                { label: "Material", value: "Fire Retardant Grade uPVC" },
                { label: "Acoustics", value: "Enhanced Sound Absorption" }
            ],
            advantages: [
                "Modular design for quick installation",
                "Excellent acoustic properties",
                "Rust and moisture proof",
                "Easily accessible for maintenance"
            ]
        }
    ],
    soffit: [
        {
            id: "upvcsoffitinterior",
            title: "PROMINANCE UPVC SOFFIT SYSTEM FOR INTERIOR",
            description: "Elegant soffit panels for interior ceilings, providing a clean and finished look.",
            image: soffitImg,
            features: ["Seamless finish", "Moisture resistant", "Maintenance free", "Quick installation"],
            isUPVC: true,
            detailedDescription: "Uniceil Soffit Systems for interiors provide a clean, modern finish to ceilings. Superior to traditional gypsum or wood systems due to their moisture resistance and durability.",
            technicalSpecs: [
                { label: "Finish", value: "Wood Grain / Solid Texture" },
                { label: "Maintenance", value: "Zero Maintenance" }
            ],
            advantages: [
                "Maintenance-free alternative to painting",
                "Moisture and rot-resistant",
                "Integrated lighting options",
                "Modern and premium finishes"
            ]
        },
        {
            id: "upvcsoffitexterior",
            title: "PROMINANCE UPVC SOFFIT SYSTEM FOR EXTERIOR",
            description: "Durable exterior soffit solutions for roof eaves, ensuring ventilation and protection.",
            image: soffitExteriorImg,
            features: ["UV resistant", "Ventilation support", "Weatherproof", "Pest resistant"],
            isUPVC: true,
            detailedDescription: "Exterior Soffits protect roof eaves while providing necessary ventilation. Made from high-grade uPVC, they withstand rain and sun without fading or deteriorating.",
            technicalSpecs: [
                { label: "Warranty", value: "Up to 20 Years" },
                { label: "Protection", value: "UV & Pest Resistant" }
            ],
            advantages: [
                "Protects roof structure from moisture",
                "Built-in ventilation for roof health",
                "Resistant to UV rays and extreme weather",
                "Prevents pests and birds from nesting"
            ]
        }
    ],
    wpe: [
        {
            id: "upvcwpecladding",
            title: "PROMINANCE UPVC WPE CLADDING",
            description: "Wood Polymer Composite (WPE) cladding offering the look of wood with the durability of UPVC.",
            image: wpeCladdingImg,
            features: ["Natural wood look", "Fade resistant", "Waterproof", "Termite proof"],
            isUPVC: true,
            detailedDescription: "WPE Cladding provides the warmth of natural wood with the superior durability of uPVC. Perfect for luxury interior and exterior wall applications with zero maintenance.",
            technicalSpecs: [
                { label: "Surface Texture", value: "Realistic Wood Grain" },
                { label: "Durability", value: "Termite & Water Proof" }
            ],
            advantages: [
                "Realistic wood-grain finishes",
                "Termite and rot proof",
                "No painting or polishing required ever",
                "Highly durable in Indian weather"
            ]
        },
        {
            id: "upvcwpedecking",
            title: "PROMINANCE UPVC WPE ANTI SLIP DECKING",
            description: "Premium anti-slip decking solution perfect for outdoor patios, pools, and balconies.",
            image: wpeImg,
            features: ["Anti-slip surface", "Splinter-free", "High durability", "All-weather use"],
            isUPVC: true,
            detailedDescription: "WPE Anti-Slip Decking is the ultimate outdoor flooring solution. It stays cool under the sun and provides excellent grip when wet, maintaining its look for decades.",
            technicalSpecs: [
                { label: "Safety", value: "Class C Anti-slip Certified" },
                { label: "Texture", value: "Bare-foot Friendly" }
            ],
            advantages: [
                "Superior anti-slip properties for safety",
                "Splinter-free and bare-foot friendly",
                "Resistant to water, rot, and decay",
                "Ideal for pool decks and balcony flooring"
            ]
        }
    ],
    aluminium: [
        {
            id: "systemaluminiumslidingwindow",
            title: "SYSTEM ALUMINIUM SLIDING WINDOW",
            description: "Precision-engineered aluminium sliding windows for smooth operation and modern style.",
            image: aluminiumImg,
            features: ["Slim profiles", "Smooth gliding", "Noise reduction", "Durable powder coating"],
            isUPVC: false
        },
        {
            id: "systemaluminium3trackslidingdoor",
            title: "SYSTEM ALUMINIUM 3 TRACK SLIDING DOOR WITH MESH",
            description: "3-track sliding door system with integrated insect mesh for ventilation and protection.",
            image: aluminiumSlidingDoorImg,
            features: ["Integrated mesh", "3-track flexibility", "Heavy-duty rollers", "Wide opening"],
            isUPVC: false
        },
        {
            id: "systemaluminiumcasementwindow",
            title: "SYSTEM ALUMINIUM CASEMENT WINDOW",
            description: "Classic aluminium casement windows offering maximum ventilation and airtight sealing.",
            image: aluminiumCasementWindowImg,
            features: ["Maximum airflow", "Tight sealing", "Secure locking", "Elegant design"],
            isUPVC: false
        },
        {
            id: "systemaluminiumcasementdoor",
            title: "SYSTEM ALUMINIUM CASEMENT DOOR",
            description: "Robust aluminium casement doors designed for main entrances and balconies.",
            image: aluminiumCasementDoorImg,
            features: ["High security", "Weather sealed", "Premium hardware", "Custom sizes"],
            isUPVC: false
        },
        {
            id: "systemaluminiumgeorgianbar",
            title: "SYSTEM ALUMINIUM CASEMENT WINDOW WITH GEORGIAN BAR",
            description: "Casement windows featuring decorative Georgian bars for a classic colonial look.",
            image: aluminiumGeorgianBarImg,
            features: ["Classic aesthetics", "Grid pattern", "Modern performance", "Easy maintenance"],
            isUPVC: false
        },
        {
            id: "systemaluminiumfrenchwindow",
            title: "SYSTEM ALUMINIUM CASEMENT FRENCH WINDOW",
            description: "Full-height French windows that bring in abundant light and elegance.",
            image: aluminiumFrenchWindowImg,
            features: ["Floor-to-ceiling glass", "Double opening", "Panoramic views", "Luxurious feel"],
            isUPVC: false
        },
        {
            id: "systemaluminiumvillaseries",
            title: "SYSTEM ALUMINIUM VILLA SERIES",
            description: "Premium Villa Series windows with added security grille and mesh options.",
            image: aluminiumVillaSeriesImg,
            features: ["Integrated grille", "Insect mesh", "Enhanced security", "All-in-one system"],
            isUPVC: false
        },
        {
            id: "systemaluminiumfixedwindow",
            title: "SYSTEM ALUMINIUM FIXED WINDOW",
            description: "Fixed aluminium windows for unobstructed views and maximum light.",
            image: aluminiumImg,
            features: ["Unobstructed view", "Energy efficient", "Slim frames", "Structural strength"],
            isUPVC: false
        },
        {
            id: "systemaluminiumbaywindow",
            title: "SYSTEM ALUMINIUM BAY WINDOW",
            description: "Projecting bay windows that create extra space and character.",
            image: aluminiumBayImg,
            features: ["Adds space", "Multi-view angles", "Architectural feature", "Custom configuration"],
            isUPVC: false
        },
        {
            id: "systemaluminiumarchwindow",
            title: "SYSTEM ALUMINIUM ARCH WINDOW",
            description: "Custom-arched aluminium windows for unique architectural statements.",
            image: aluminiumArchImg,
            features: ["Custom shapes", "Artistic appeal", "Fixed or opening", "Precision bending"],
            isUPVC: false
        },
        {
            id: "systemaluminiumtophungwindow",
            title: "SYSTEM ALUMINIUM TOP HUNG WINDOW",
            description: "Top-hung awning windows perfect for ventilation even during light rain.",
            image: aluminiumTopHungImg,
            features: ["Rain protection", "Secure ventilation", "Space saving", "Easy operation"],
            isUPVC: false
        }
    ]
};
