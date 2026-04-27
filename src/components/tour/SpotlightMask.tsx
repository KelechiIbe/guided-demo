import React, { useEffect, useState, useCallback } from 'react';
import { useTour } from '../../context/TourContext';
import { motion } from 'framer-motion';

const SpotlightMask: React.FC = () => {
  const { currentStep, isTourActive } = useTour();
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  const updateRect = useCallback(() => {
    if (!currentStep.targetSelector) return;
    const element = document.querySelector(currentStep.targetSelector);
    if (element) {
      const rect = element.getBoundingClientRect();
      
      // Only update if significantly different to avoid micro-renders
      setTargetRect(prev => {
        if (!prev) return rect;
        if (
          Math.abs(prev.x - rect.x) > 1 ||
          Math.abs(prev.y - rect.y) > 1 ||
          Math.abs(prev.width - rect.width) > 1 ||
          Math.abs(prev.height - rect.height) > 1
        ) {
          return rect;
        }
        return prev;
      });
    } else {
      setTargetRect(null);
    }
  }, [currentStep.targetSelector]);

  useEffect(() => {
    if (!isTourActive) return;

    // Use a combination of polling and listeners for rock-solid tracking
    updateRect();
    
    // Polling for animations/dynamic layouts
    const interval = setInterval(updateRect, 100);
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true); // true to capture all scrolls

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [updateRect, isTourActive]);

  if (!isTourActive) return null;

  // If no rect is found yet, just dim the whole screen
  const maskPath = targetRect 
    ? `M0,0 H20000 V20000 H0 Z M${targetRect.left - 8},${targetRect.top - 8} h${targetRect.width + 16} v${targetRect.height + 16} h-${targetRect.width + 16} Z`
    : `M0,0 H20000 V20000 H0 Z`;

  return (
    <div className="fixed inset-0 z-[80] pointer-events-none w-full h-full overflow-hidden">
      <svg width="100%" height="100%" className="w-full h-full">
        <defs>
          <mask id="spotlight-mask">
            {/* White fills everything (making it opaque), Black punches a hole (transparent) */}
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {targetRect && (
              <motion.rect
                fill="black"
                rx="8" // rounded corners for the highlight
                initial={false}
                animate={{
                  x: targetRect.left - 8,
                  y: targetRect.top - 8,
                  width: targetRect.width + 16,
                  height: targetRect.height + 16
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </mask>
        </defs>
        <rect 
          x="0" 
          y="0" 
          width="100%" 
          height="100%" 
          fill="rgba(0, 0, 0, 0.6)" 
          mask="url(#spotlight-mask)"
        />
      </svg>
      {/* Invisible overlay over the rest of the screen to block clicks, except on the hole */}
      <div 
        className="absolute inset-0 z-10 pointer-events-auto"
        style={{
          clipPath: targetRect 
            ? `polygon(0% 0%, 0% 100%, ${targetRect.left}px 100%, ${targetRect.left}px ${targetRect.top}px, ${targetRect.right}px ${targetRect.top}px, ${targetRect.right}px ${targetRect.bottom}px, ${targetRect.left}px ${targetRect.bottom}px, ${targetRect.left}px 100%, 100% 100%, 100% 0%)` 
            : 'none'
        }}
        onClick={(e) => {
          // Block clicks outside the highlighted area
          e.preventDefault();
          e.stopPropagation();
        }}
      />
    </div>
  );
};

export default SpotlightMask;
