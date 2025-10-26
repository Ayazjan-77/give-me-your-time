
import React from 'react';
import { ThumbUpIcon, ThumbDownIcon } from './Icons';

interface FeedbackProps {
  onFeedback: (rating: 'up' | 'down') => void;
}

const Feedback: React.FC<FeedbackProps> = ({ onFeedback }) => {
  return (
    <div className="mt-8 p-6 bg-slate-800/50 rounded-lg border border-slate-700 text-center animate-fade-in">
      <h3 className="text-lg font-semibold text-slate-300 mb-4">Was this study plan helpful?</h3>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => onFeedback('up')}
          aria-label="Helpful"
          className="group flex items-center justify-center p-3 bg-slate-700 border-2 border-transparent rounded-full transition-all duration-300 hover:bg-green-500 hover:border-green-400 hover:scale-110"
        >
          <ThumbUpIcon className="w-6 h-6 text-slate-300 group-hover:text-white" />
        </button>
        <button
          onClick={() => onFeedback('down')}
          aria-label="Not helpful"
          className="group flex items-center justify-center p-3 bg-slate-700 border-2 border-transparent rounded-full transition-all duration-300 hover:bg-red-500 hover:border-red-400 hover:scale-110"
        >
          <ThumbDownIcon className="w-6 h-6 text-slate-300 group-hover:text-white" />
        </button>
      </div>
    </div>
  );
};

export default Feedback;
