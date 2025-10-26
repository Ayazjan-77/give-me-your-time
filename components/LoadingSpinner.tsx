import React, { useState, useEffect } from 'react';
import { AcademicCapIcon, BeakerIcon, CalculatorIcon, GlobeAltIcon, SparklesIcon } from './Icons';

const loadingStages = [
  { 
    Icon: GlobeAltIcon, 
    text: "Analyzing Physics principles..." 
  },
  { 
    Icon: CalculatorIcon, 
    text: "Calculating Math strategies..." 
  },
  { 
    Icon: BeakerIcon, 
    text: "Formulating Chemistry concepts..." 
  },
  { 
    Icon: AcademicCapIcon, 
    text: "Structuring Biology insights..." 
  },
  { 
    Icon: SparklesIcon, 
    text: "Polishing your study plan..." 
  },
];

const LoadingSpinner: React.FC = () => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStageIndex((prevIndex) => (prevIndex + 1) % loadingStages.length);
    }, 800); // Cycle through stages every 800ms

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const { Icon, text } = loadingStages[currentStageIndex];

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative h-12 w-12 mb-4">
        {loadingStages.map(({ Icon }, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 transition-opacity duration-500 ${
              index === currentStageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Icon className="h-12 w-12 text-cyan-400" />
          </div>
        ))}
      </div>
      <p className="mt-4 text-slate-400 text-center transition-opacity duration-300">
        {text}
      </p>
    </div>
  );
};

export default LoadingSpinner;