import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      title: 'Secondary School Student',
      company: 'Secondary School',
      location: 'Ponhea Loeur, Kandal',
      period: '2017 - 2020',
      description: 'Attended secondary school with a strong interest in science, mathematics, and technology. Built foundational skills in logical thinking and problem-solving.',
      achievements: [
        'Explored subjects like math, physics, biology, and chemistry',
        'Improved study skills and academic discipline',
        'Became curious about how science explains the real world'
      ]
    },
    {
      title: 'High School Student',
      company: 'Tepronom High School',
      location: 'Ponhea Loeur, Kandal',
      period: '2021 - 2023',
      description: 'Completed secondary education with a focus on science and mathematics. Developed strong foundations in analytical thinking, teamwork, and academic discipline.',
      achievements: [
        'Maintained strong academic performance in science subjects',
        'Developed critical thinking and problem-solving skills',
        'Participated in collaborative learning and group projects'
      ]
    },
    {
      title: 'Data Science Student',
      company: 'Institute of Technology of Cambodia',
      location: 'Russian Conf Norodom Boulevard, Phnom Penh',
      period: '2024 - Present',
      description: 'Currently studying core topics in data science including Python programming, data analysis, and machine learning. Actively exploring how to use data to uncover insights and solve real-world problems.',
      achievements: [
        'Built projects using Python, Pandas, and Matplotlib',
        'Gained hands-on experience with data visualization and cleaning',
        'Explored supervised learning using Scikit-learn',
        'Worked on group projects involving real-world datasets'
      ]
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-pink-50 to-rose-50 dark:from-blue-900 dark:to-slate-800"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] transform md:-translate-x-0.5"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row items-start md:items-center mb-8 sm:mb-12 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: `${400 + index * 200}ms`,
                animationDelay: `${400 + index * 200}ms` 
              }}
            >
              {/* Timeline dot */}
              <div className="absolute left-2 sm:left-4 md:left-1/2 w-4 h-4 bg-gradient-to-r from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] rounded-full transform md:-translate-x-2 flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>

              {/* Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'} pl-8 sm:pl-12 md:pl-0 pr-2 sm:pr-4 md:pr-0`}>
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="flex flex-col sm:flex-row sm:items-center mb-3">
                    <div className="flex items-center mb-2 sm:mb-0">
                      <Briefcase size={18} className="text-[#ea638c] dark:text-[#72ddf7] mr-2 flex-shrink-0" />
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
                        {exp.title}
                      </h3>
                    </div>
                  </div>

                  <div className="text-base sm:text-lg font-semibold text-[#ea638c] dark:text-[#72ddf7] mb-2">
                    {exp.company}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1 flex-shrink-0" />
                      <span className="truncate">{exp.period}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1 flex-shrink-0" />
                      <span className="truncate">{exp.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm sm:text-base leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.achievements.length > 0 && (
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-[#ea638c] dark:bg-[#72ddf7] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;