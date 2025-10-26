
import React, { useState, useCallback } from 'react';
import { generateCourse } from './services/geminiService';
import type { Course } from './types';
import Header from './components/Header';
import CourseDisplay from './components/CourseDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Welcome from './components/Welcome';
import Feedback from './components/Feedback';
import { SparklesIcon, AcademicCapIcon } from './components/Icons';

const App: React.FC = () => {
  const [courseData, setCourseData] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);

  const handleGenerateCourse = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCourseData(null);
    setFeedbackSubmitted(false); // Reset feedback for new course
    try {
      const data = await generateCourse();
      setCourseData(data);
    } catch (err) {
      setError('Failed to generate course. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleFeedback = useCallback((rating: 'up' | 'down') => {
    try {
      const feedback = {
        rating,
        courseTitle: courseData?.title || 'Unknown Course',
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem('lastCourseFeedback', JSON.stringify(feedback));
      setFeedbackSubmitted(true);
    } catch (error) {
      console.error("Failed to save feedback to localStorage:", error);
      // Still update UI to show thank you message
      setFeedbackSubmitted(true);
    }
  }, [courseData]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <div className="w-full max-w-4xl text-center">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 md:p-10 border border-slate-700 shadow-2xl shadow-cyan-500/10">
            <AcademicCapIcon className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-4">
              AI-Powered 5-Minute Study Course
            </h1>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              For aspiring engineering & medical students. Get a hyper-focused study plan for Physics, Math, Chemistry, and Biology in seconds.
            </p>
            
            <button
              onClick={handleGenerateCourse}
              disabled={isLoading}
              className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white bg-slate-800 border-2 border-cyan-500 rounded-lg overflow-hidden transition-all duration-300 ease-in-out hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              <span className="absolute w-0 h-0 transition-all duration-300 ease-out bg-cyan-500 group-hover:w-full group-hover:h-full"></span>
              <span className="relative flex items-center">
                <SparklesIcon className="w-6 h-6 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                {isLoading ? 'Generating...' : 'Create My Study Plan'}
              </span>
            </button>
          </div>

          <div className="mt-12 w-full">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorMessage message={error} />}
            {courseData && <CourseDisplay course={courseData} />}
            
            {courseData && !isLoading && !error && (
              <div className="mt-8">
                {!feedbackSubmitted ? (
                  <Feedback onFeedback={handleFeedback} />
                ) : (
                  <div className="text-center p-4 text-green-400 bg-green-900/50 rounded-lg border border-green-700 animate-fade-in">
                    <p>Thank you for your feedback!</p>
                  </div>
                )}
              </div>
            )}

            {!isLoading && !error && !courseData && <Welcome />}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Gemini API. Designed for peak performance.</p>
      </footer>
    </div>
  );
};

export default App;
