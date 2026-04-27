import React, { useEffect, useState } from 'react';
import { useTour } from '../../context/TourContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, ChevronRight, CheckCircle2 } from 'lucide-react';
import { demoSteps } from '../../data/demoFlow';

const CoachMark: React.FC = () => {
  const { currentStep, nextStep, currentStepIndex, isTourActive } = useTour();
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (!isTourActive) return;
    const interval = setInterval(() => {
      const el = document.querySelector(currentStep.targetSelector);
      if (el) setTargetRect(el.getBoundingClientRect());
      else setTargetRect(null);
    }, 100);
    return () => clearInterval(interval);
  }, [currentStep, isTourActive]);

  if (!isTourActive || !targetRect) return null;

  const isLastStep = currentStepIndex === demoSteps.length - 1;

  // Calculate position based on the tooltipPosition preference
  let top = 0;
  let left = 0;
  
  const MARGIN = 20;
  const TOOLTIP_WIDTH = 320;
  const TOOLTIP_HEIGHT = 150; // estimate

  switch (currentStep.tooltipPosition) {
    case 'top':
      top = targetRect.top - TOOLTIP_HEIGHT - MARGIN;
      left = targetRect.left + (targetRect.width / 2) - (TOOLTIP_WIDTH / 2);
      break;
    case 'bottom':
      top = targetRect.bottom + MARGIN;
      left = targetRect.left + (targetRect.width / 2) - (TOOLTIP_WIDTH / 2);
      break;
    case 'left':
      top = targetRect.top + (targetRect.height / 2) - (TOOLTIP_HEIGHT / 2);
      left = targetRect.left - TOOLTIP_WIDTH - MARGIN;
      break;
    case 'right':
      top = targetRect.top + (targetRect.height / 2) - (TOOLTIP_HEIGHT / 2);
      left = targetRect.right + MARGIN;
      break;
  }

  // Keep within viewport bounds
  if (left < MARGIN) left = MARGIN;
  if (left + TOOLTIP_WIDTH > window.innerWidth - MARGIN) left = window.innerWidth - TOOLTIP_WIDTH - MARGIN;
  if (top < MARGIN) top = MARGIN;
  if (top + TOOLTIP_HEIGHT > window.innerHeight - MARGIN) top = window.innerHeight - TOOLTIP_HEIGHT - MARGIN;

  return (
    <AnimatePresence>
      <motion.div
        key={currentStep.id}
        initial={{ opacity: 0, y: 10, scale: 0.95 }}
        animate={{ 
          opacity: 1, 
          y: 0, 
          scale: 1,
          left,
          top
        }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed z-[90] w-[320px] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden pointer-events-auto"
        style={{ position: 'fixed' }}
      >
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
              <Volume2 size={14} className="animate-pulse" />
            </div>
            <span className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
              Step {currentStepIndex + 1} of {demoSteps.length}
            </span>
          </div>
          
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            {currentStep.narration}
          </p>

          <div className="flex justify-between items-center">
            <div className="flex gap-1">
              {demoSteps.slice(0, 5).map((_, i) => ( // Show small dot indicator for context
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full ${i === currentStepIndex % 5 ? 'w-4 bg-brand-600' : 'w-1.5 bg-gray-200'}`} 
                />
              ))}
            </div>
            
            <button
              onClick={nextStep}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {isLastStep ? 'Finish Tour' : 'Next'}
              {isLastStep ? <CheckCircle2 size={16} /> : <ChevronRight size={16} />}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CoachMark;
