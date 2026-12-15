import PackageCard from "@/components/PackageCard";

export default function Packages() {
  const packages = [
    { category: "Domestic Tours", items: [
        { title: "Majestic Manali", image: "/placeholder", duration: "4 Days / 3 Nights", price: "$199", location: "Manali" },
        { title: "Kerala Bliss", image: "/placeholder", duration: "6 Days / 5 Nights", price: "$299", location: "Kerala" },
        { title: "Goa Getaway", image: "/placeholder", duration: "3 Days / 2 Nights", price: "$150", location: "Goa" },
    ]},
    { category: "International Tours", items: [
        { title: "Beautiful Bali", image: "/placeholder", duration: "5 Days / 4 Nights", price: "$499", location: "Bali" },
        { title: "Dubai Delights", image: "/placeholder", duration: "5 Days / 4 Nights", price: "$599", location: "Dubai" },
        { title: "Thai Escape", image: "/placeholder", duration: "5 Days / 4 Nights", price: "$399", location: "Thailand" },
    ]},
    { category: "Honeymoon Packages", items: [
        { title: "Romantic Maldives", image: "/placeholder", duration: "4 Days / 3 Nights", price: "$899", location: "Maldives" },
    ]}
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Tour Packages</h2>
          <p className="mt-4 text-xl text-gray-500">Explore our wide range of holiday packages.</p>
        </div>

        {packages.map((cat, idx) => (
            <div key={idx} className="mb-16">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-200 pb-2 inline-block">{cat.category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cat.items.map((pkg, i) => (
                        <PackageCard key={i} {...pkg} />
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
