
import React from 'react';
import { AcademicCapIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-800">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <AcademicCapIcon className="w-8 h-8 text-cyan-400" />
            <span className="text-xl font-bold text-slate-200">5-Min Study Planner</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
