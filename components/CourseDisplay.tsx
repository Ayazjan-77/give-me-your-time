import React from 'react';
import type { Course } from '../types';
import { AcademicCapIcon, BeakerIcon, CalculatorIcon, GlobeAltIcon, LightBulbIcon } from './Icons';

interface CourseDisplayProps {
  course: Course;
}

const getIconForSubject = (subjectName: string): React.ReactNode => {
    const lowerCaseName = subjectName.toLowerCase();
    const iconClass = "w-10 h-10 text-cyan-400 mb-4";

    if (lowerCaseName.includes('physics')) {
        return <GlobeAltIcon className={iconClass} />;
    }
    if (lowerCaseName.includes('math')) {
        return <CalculatorIcon className={iconClass} />;
    }
    if (lowerCaseName.includes('chemistry')) {
        return <BeakerIcon className={iconClass} />;
    }
    if (lowerCaseName.includes('biology')) {
        return <AcademicCapIcon className={iconClass} />;
    }
    return <LightBulbIcon className={iconClass} />;
}

const CourseDisplay: React.FC<CourseDisplayProps> = ({ course }) => {
  return (
    <div className="text-left w-full animate-fade-in space-y-8">
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-3">
          {course.title}
        </h2>
        <p className="text-slate-400">{course.introduction}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {course.subjects.map((subject, index) => (
          <div 
            key={index} 
            className="bg-slate-800 rounded-xl border border-slate-700 p-6 flex flex-col hover:border-cyan-500 transition-colors duration-300 transform hover:-translate-y-1"
            >
            <div className="flex items-center mb-6">
                {getIconForSubject(subject.name)}
                <h3 className="text-2xl font-semibold text-white ml-4">{subject.name}</h3>
            </div>
            <div className="space-y-6 text-left">
              {/* Tips */}
              <div>
                <h4 className="font-semibold text-cyan-300 mb-3 flex items-center text-lg">
                  <LightBulbIcon className="w-5 h-5 mr-2" />
                  Key Tips
                </h4>
                <ul className="space-y-2 list-none text-slate-300 pl-1">
                  {subject.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Objectives */}
              <div>
                <h4 className="font-semibold text-cyan-300 mb-3 flex items-center text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  Learning Objectives
                </h4>
                <ul className="space-y-2 list-none text-slate-300 pl-1">
                  {subject.learning_objectives.map((objective, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Assessments */}
              <div>
                <h4 className="font-semibold text-cyan-300 mb-3 flex items-center text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  Assessment Methods
                </h4>
                <ul className="space-y-2 list-none text-slate-300 pl-1">
                  {subject.assessment_methods.map((method, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDisplay;