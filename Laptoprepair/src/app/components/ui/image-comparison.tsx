
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { ChevronsLeftRight } from 'lucide-react';

interface ImageComparisonProps {
    beforeImage: string;
    afterImage: string;
    className?: string;
    beforeLabel?: string;
    afterLabel?: string;
}

export function ImageComparison({
    beforeImage,
    afterImage,
    className = '',
    beforeLabel = 'Before',
    afterLabel = 'After'
}: ImageComparisonProps) {
    const [isResizing, setIsResizing] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [sliderPosition, setSliderPosition] = useState(50); // percentage

    const handleMouseDown = useCallback(() => {
        setIsResizing(true);
    }, []);

    const handleTouchStart = useCallback(() => {
        setIsResizing(true);
    }, []);

    const handleMouseUp = useCallback(() => {
        setIsResizing(false);
    }, []);

    const handleMove = useCallback(
        (clientX: number) => {
            if (!isResizing || !containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const width = rect.width;
            const percentage = Math.max(0, Math.min(100, (x / width) * 100));

            setSliderPosition(percentage);
        },
        [isResizing]
    );

    useEffect(() => {
        const handleWindowMouseMove = (e: MouseEvent) => handleMove(e.clientX);
        const handleWindowTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
        const handleWindowMouseUp = () => setIsResizing(false);
        const handleWindowTouchEnd = () => setIsResizing(false);

        if (isResizing) {
            window.addEventListener('mousemove', handleWindowMouseMove);
            window.addEventListener('touchmove', handleWindowTouchMove);
            window.addEventListener('mouseup', handleWindowMouseUp);
            window.addEventListener('touchend', handleWindowTouchEnd);
        }

        return () => {
            window.removeEventListener('mousemove', handleWindowMouseMove);
            window.removeEventListener('touchmove', handleWindowTouchMove);
            window.removeEventListener('mouseup', handleWindowMouseUp);
            window.removeEventListener('touchend', handleWindowTouchEnd);
        };
    }, [isResizing, handleMove]);

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-full overflow-hidden select-none cursor-ew-resize group ${className}`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            {/* Before Image (Underneath) */}
            <img
                src={beforeImage}
                alt="Before"
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
            />
            {/* Before Label */}
            <div className="absolute top-4 left-4 z-10 bg-black/50 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {beforeLabel}
            </div>


            {/* After Image (Overlay with Clip Path) */}
            <div
                className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img
                    src={afterImage}
                    alt="After"
                    className="absolute top-0 left-0 w-full h-full object-cover"
                />
                {/* After Label */}
                <div className="absolute top-4 right-4 z-10 bg-black/50 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {afterLabel}
                </div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.3)]"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-transform">
                    <ChevronsLeftRight size={16} className="text-gray-800" />
                </div>
            </div>
        </div>
    );
}
