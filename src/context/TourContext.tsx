import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { demoSteps, DemoStep } from '../data/demoFlow';

interface TourContextType {
  currentStepIndex: number;
  currentStep: DemoStep;
  nextStep: () => void;
  prevStep: () => void;
  isTourActive: boolean;
  setIsTourActive: (active: boolean) => void;
}

const TourContext = createContext<TourContextType | null>(null);

export const TourProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isTourActive, setIsTourActive] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const currentStep = demoSteps[currentStepIndex];

  // Voice Guidance implementation
  const speakNarration = useCallback((text: string) => {
    if ('speechSynthesis' in window && isTourActive) {
      window.speechSynthesis.cancel(); // Stop current speech
      
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      
      // Attempt to find a Nigerian male voice, fallback to any en-NG, then any English
      const ngMaleVoice = voices.find(v => v.lang === 'en-NG' && (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('abeo'))) ||
                          voices.find(v => v.lang === 'en-NG') ||
                          voices.find(v => v.lang.startsWith('en-'));
                          
      if (ngMaleVoice) {
        utterance.voice = ngMaleVoice;
      }
      
      utterance.rate = 0.95; // Slightly slower
      utterance.pitch = 0.9; // Slightly lower pitch to sound more male if forced fallback
      window.speechSynthesis.speak(utterance);
    }
  }, [isTourActive]);

  // Handle voices loaded event (needed for some browsers like Chrome)
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        // Voices are ready
      };
    }
    
    // Cleanup on unmount
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // When step changes, navigate and speak
  useEffect(() => {
    if (isTourActive) {
      // 1. Navigate to the correct route for this step
      if (location.pathname !== currentStep.route) {
        navigate(currentStep.route);
      }
      // 2. Speak the narration
      speakNarration(currentStep.narration);
    }
  }, [currentStepIndex, isTourActive, navigate, location.pathname, currentStep.route, currentStep.narration, speakNarration]);

  const nextStep = () => {
    if (currentStepIndex < demoSteps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <TourContext.Provider value={{
      currentStepIndex,
      currentStep,
      nextStep,
      prevStep,
      isTourActive,
      setIsTourActive
    }}>
      {children}
    </TourContext.Provider>
  );
};

export const useTour = () => {
  const context = useContext(TourContext);
  if (!context) throw new Error('useTour must be used within TourProvider');
  return context;
};
