import React from 'react';
import { useTour } from '../../context/TourContext';
import { demoSteps } from '../../data/demoFlow';
import { motion } from 'framer-motion';

const DemoProgressBar: React.FC = () => {
  const { currentStepIndex, isTourActive } = useTour();
  
  if (!isTourActive) return null;

  const progress = ((currentStepIndex + 1) / demoSteps.length) * 100;

  return (
    <div className="fixed top-0 left-0 w-full h-1.5 bg-gray-200 z-[100]">
      <motion.div 
        className="h-full bg-brand-600"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
    </div>
  );
};

export default DemoProgressBar;
