
import React from 'react';

type IconProps = {
    className?: string;
};

export const SparklesIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 01-1.414 1.414L12 6.414l-2.293 2.293a1 1 0 01-1.414-1.414L10 4.707M12 21l-2.293-2.293a1 1 0 011.414-1.414L12 17.586l2.293-2.293a1 1 0 011.414 1.414L14 19.293M17 3l-2.293 2.293a1 1 0 01-1.414-1.414L14 2.293l2.293 2.293a1 1 0 011.414 1.414L17 7.586m-5 10l-2.293 2.293a1 1 0 01-1.414-1.414L10 16.414l-2.293 2.293a1 1 0 01-1.414-1.414L8 15.293m7-7l2.293 2.293a1 1 0 01-1.414 1.414L16 13.586l-2.293 2.293a1 1 0 01-1.414-1.414L14 12.707" />
  </svg>
);

export const AcademicCapIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
    </svg>
);

export const BeakerIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.363-.448c-.57-.108-1.14-.323-1.657-.645a4.473 4.473 0 00-2.822-2.822c-.323-.517-.538-1.087-.645-1.657l-.448-2.363a2 2 0 00-.547-1.022A2 2 0 0014.572 4H9.428a2 2 0 00-1.428.586 2 2 0 00-.547 1.022l-.448 2.363c-.108.57-.323 1.14-.645 1.657a4.473 4.473 0 00-2.822 2.822c-.517.323-1.087.538-1.657.645l-2.363.448a2 2 0 00-1.022.547A2 2 0 004 16.572v.856a2 2 0 00.586 1.428 2 2 0 001.022.547l2.363.448c.57.108 1.14.323 1.657.645a4.473 4.473 0 002.822 2.822c.323.517.538 1.087.645 1.657l.448 2.363a2 2 0 00.547 1.022A2 2 0 009.428 20h5.144a2 2 0 001.428-.586 2 2 0 00.547-1.022l.448-2.363c.108-.57.323-1.14.645-1.657a4.473 4.473 0 002.822-2.822c.517-.323 1.087-.538 1.657-.645l2.363-.448a2 2 0 001.022-.547A2 2 0 0020 17.428v-.856a2 2 0 00-.586-1.428z" />
    </svg>
);

export const CalculatorIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

export const GlobeAltIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" />
    </svg>
);

export const LightBulbIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

export const ThumbUpIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a3 3 0 00-3-3l-3 9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
    </svg>
);

export const ThumbDownIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.738 3h4.017c.163 0 .326.02.485.06L17 4m-7 10v5a3 3 0 003 3l3-9m-7 10h2m-2 0h2M17 4h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
    </svg>
);
