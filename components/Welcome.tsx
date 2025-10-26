
import React from 'react';
import { AcademicCapIcon, BeakerIcon, CalculatorIcon, GlobeAltIcon } from './Icons';

const Welcome: React.FC = () => {
    return (
        <div className="text-center p-8 bg-slate-800/30 rounded-lg border border-dashed border-slate-700">
            <h2 className="text-2xl font-semibold text-slate-300 mb-4">Ready to Supercharge Your Studies?</h2>
            <p className="text-slate-400 mb-6">Click the button above to generate your personalized 5-minute study plan.</p>
            <div className="flex justify-center items-center space-x-6 text-cyan-500">
                <div className="flex flex-col items-center">
                    <GlobeAltIcon className="w-10 h-10" />
                    <span className="text-sm mt-1 text-slate-500">Physics</span>
                </div>
                <div className="flex flex-col items-center">
                    <CalculatorIcon className="w-10 h-10" />
                     <span className="text-sm mt-1 text-slate-500">Math</span>
                </div>
                 <div className="flex flex-col items-center">
                    <BeakerIcon className="w-10 h-10" />
                     <span className="text-sm mt-1 text-slate-500">Chemistry</span>
                </div>
                 <div className="flex flex-col items-center">
                    <AcademicCapIcon className="w-10 h-10" />
                     <span className="text-sm mt-1 text-slate-500">Biology</span>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
