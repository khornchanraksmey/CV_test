import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import MyPhoto from '../components/MyPhoto.png';
const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const titles = [' Data Analyst', ' Machine Learning Engineer', 'Artificial Intelligence', 'Data Engineer'];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, titles]);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 dark:bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-rose-300 dark:bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 dark:bg-slate-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-4 animate-fade-in-up">
            <img
              src={MyPhoto}
              alt="KHORN CHANRAKSMEY"
              className="w-44 h-44 rounded-full border-8 border-white shadow-xl object-cover ring-4 ring-pink-300 dark:ring-indigo-400 hover:scale-105 transition-transform duration-300"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            <span className="bg-gradient-to-r from-[#ea638c] via-[#72ddf7] to-[#ea638c] dark:from-[#72ddf7] dark:via-[#ea638c] dark:to-[#72ddf7] bg-clip-text text-transparent">
              KHORN CHANRAKSMEY
            </span>
          </h1>

          <div className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-8 h-10 animate-fade-in-up animation-delay-400">
            <span className="inline-block">I'm a </span>
            <span className="text-[#ea638c] dark:text-[#72ddf7] font-semibold">
              {text}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          <p className="text-xl text-gray-700 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-600">
            As a beginner in data science, I'm excited to explore how data solves real problems using tools like Python, Pandas, and SQL. I'm curious about new technologies and enjoy learning data cleaning, visualization, and machine learning. Each step fuels my passion for combining creativity and logic in this inspiring field.
          </p>

          <div className="flex justify-center space-x-6 mb-12 animate-fade-in-up animation-delay-800">
            <a
              href="https://github.com/khornchanraksmey"
              className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[#ea638c] dark:hover:text-[#72ddf7] water-drop ripple-effect"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/raks-mey-4317022bb/"
              className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[#ea638c] dark:hover:text-[#72ddf7] water-drop ripple-effect"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="chanraksmeykhorn@gmail.com"
              className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-[#ea638c] dark:hover:text-[#72ddf7] water-drop ripple-effect"
            >
              <Mail size={24} />
            </a>
          </div>

          <button
            onClick={scrollToNext}
            className="animate-bounce text-gray-400 hover:text-[#ea638c] dark:hover:text-[#72ddf7] transition-colors duration-300 water-drop"
          >
            <ChevronDown size={32} />
          </button>
          
          {/* Floating water bubbles */}
          <div className="water-bubble"></div>
          <div className="water-bubble"></div>
          <div className="water-bubble"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;