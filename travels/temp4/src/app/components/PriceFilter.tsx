import { useState } from 'react';
import { motion } from 'motion/react';
import { IndianRupee } from 'lucide-react';

interface PriceFilterProps {
  min: number;
  max: number;
  onFilterChange: (range: [number, number]) => void;
}

export function PriceFilter({ min, max, onFilterChange }: PriceFilterProps) {
  const [range, setRange] = useState<[number, number]>([min, max]);

  const handleMinChange = (value: number) => {
    const newRange: [number, number] = [value, range[1]];
    setRange(newRange);
    onFilterChange(newRange);
  };

  const handleMaxChange = (value: number) => {
    const newRange: [number, number] = [range[0], value];
    setRange(newRange);
    onFilterChange(newRange);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <IndianRupee className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold text-gray-900">Price Range</h3>
      </div>

      <div className="space-y-6">
        {/* Min Price Slider */}
        <div>
          <label className="text-sm text-gray-600 mb-2 block">
            Minimum: ₹{range[0].toLocaleString('en-IN')}
          </label>
          <input
            type="range"
            min={min}
            max={max}
            value={range[0]}
            onChange={(e) => handleMinChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Max Price Slider */}
        <div>
          <label className="text-sm text-gray-600 mb-2 block">
            Maximum: ₹{range[1].toLocaleString('en-IN')}
          </label>
          <input
            type="range"
            min={min}
            max={max}
            value={range[1]}
            onChange={(e) => handleMaxChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Visual Range Display */}
        <motion.div
          layout
          className="relative h-2 bg-gray-200 rounded-full overflow-hidden"
        >
          <motion.div
            layout
            className="absolute h-full bg-blue-600"
            style={{
              left: `${((range[0] - min) / (max - min)) * 100}%`,
              right: `${100 - ((range[1] - min) / (max - min)) * 100}%`
            }}
          />
        </motion.div>

        {/* Summary */}
        <div className="bg-blue-50 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Selected Range</p>
          <p className="text-xl font-bold text-blue-600">
            ₹{range[0].toLocaleString('en-IN')} - ₹{range[1].toLocaleString('en-IN')}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
