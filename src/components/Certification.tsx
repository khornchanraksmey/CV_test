import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education: React.FC = () => {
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

  const education = [
    {
      degree: "Foundation Year I in Data Science Engineering",
      school: "Institute of Technology of Cambodia",
      location: "Russian Conf Norodom Boulevard, Phnom Penh",
      period: "2023 - 2024",
      gpa: "3.8/4.0",
      achievements: [
        "Strong academic foundation in mathematics and programming",
        "Participated in multiple workshops and group projects",
        "Actively prepared for admission into full engineering degree"
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/f/f7/Institute_of_Technology_of_Cambodia_logo.png",
    },
    {
      degree: "Foundation Year II in Data Science Engineering",
      school: "Institute of Technology of Cambodia",
      location: "Russian Conf Norodom Boulevard, Phnom Penh",
      period: "2024 - 2025",
      gpa: "2.9/4.0",
      achievements: [
        "Advanced coursework in data structures and algorithms",
        "Hands-on experience with data analysis tools",
        "Collaborative projects in machine learning fundamentals"
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/f/f7/Institute_of_Technology_of_Cambodia_logo.png",
    }
  ];

  const certifications = [
    {
      name: "Engineering and Data Science Essentials",
      issuer: "Udemy",
      date: "Jan 2025",
      image: "https://img-c.udemycdn.com/course/750x422/567828_67d0.jpg"
    },
    {
      name: "SAP Analytics Cloud Training",
      issuer: "ASEAN Data Science Explorers 2025",
      date: "Apr 2025",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQFWXFS-U8zFYQ/profile-treasury-image-shrink_800_800/B4EZavIYjxHMAk-/0/1746694933699?e=1754928000&v=beta&t=2Dt-zO-5u8o0ZXd6Al-TFz9_hDT8OjSZivyBjqtsIi0"
    },
    {
      name: "Python Programming: Build a Strong Foundation",
      issuer: "Udemy",
      date: "May 2025",
      image: "https://img-c.udemycdn.com/course/750x422/629302_8a2d_2.jpg"
    },
    {
      name: "Python Data Structures",
      issuer: "University of Michigan, Coursera",
      date: "Apr 2025",
      image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~TUT1MIBYSBA5/CERTIFICATE_LANDING_PAGE~TUT1MIBYSBA5.jpeg"
    },
    {
      name: "What is Data Science?",
      issuer: "IBM, Coursera",
      date: "Aug 2025",
      image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~TQPP9N2FDVGB/CERTIFICATE_LANDING_PAGE~TQPP9N2FDVGB.jpeg"
    },
    {
      name: "Data Science Masterclass: Python A-Z for ML",
      issuer: "Udemy",
      date: "Aug 2025",
      image: "https://udemy-certificate.s3.amazonaws.com/image/UC-146cdb8e-a2aa-4506-9c65-80d0bda2fea0.jpg?v=1754111739000"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="education" 
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-pink-50 to-rose-50 dark:from-slate-800 dark:to-slate-700"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Education & <span className="bg-gradient-to-r from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className={`w-20 sm:w-24 h-1 bg-gradient-to-r from-[#ea638c] to-[#72ddf7] dark:from-[#72ddf7] dark:to-[#ea638c] mx-auto rounded-full transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        {/* Education */}
        <div className="mb-12 sm:mb-16">
          <h3 className={`text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8 flex items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}>
            <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-[#ea638c] dark:text-[#72ddf7] mr-2 sm:mr-3" />
            Academic Background
          </h3>
          
          <div className="space-y-6 sm:space-y-8">
            {education.map((edu, index) => (
              <div 
                key={index} 
                className={`bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${600 + index * 200}ms` }}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-1/3">
                    <div className="h-40 sm:h-48 md:h-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center p-4">
                      <img
                        src={edu.image}
                        alt={edu.school}
                        className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = `<div class="text-gray-400 dark:text-gray-500 text-center"><GraduationCap size={48} /></div>`;
                        }}
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-2/3 p-4 sm:p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div className="mb-3 sm:mb-0">
                        <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">{edu.degree}</h4>
                        <p className="text-[#ea638c] dark:text-[#72ddf7] font-semibold text-base sm:text-lg">{edu.school}</p>
                      </div>
                      <div className="text-left sm:text-right flex-shrink-0">
                        <div className="flex items-center text-gray-600 dark:text-gray-400 mb-1">
                          <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
                          <span className="text-sm">{edu.period}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                          <span className="text-sm">{edu.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <span className="inline-block bg-gradient-to-r from-[#ea638c]/10 to-[#72ddf7]/10 dark:from-[#72ddf7]/20 dark:to-[#ea638c]/20 text-[#ea638c] dark:text-[#72ddf7] px-3 py-1 rounded-full text-sm font-semibold border border-[#ea638c]/20 dark:border-[#72ddf7]/20">
                        GPA: {edu.gpa}
                      </span>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                        <Award className="w-4 h-4 text-[#ea638c] dark:text-[#72ddf7] mr-2" />
                        Achievements
                      </h5>
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                            <div className="w-2 h-2 bg-[#ea638c] dark:bg-[#72ddf7] rounded-full mr-3 mt-2 flex-shrink-0"></div>
                            <span className="leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className={`text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8 flex items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '1000ms' }}>
            <Award className="w-6 h-6 sm:w-8 sm:h-8 text-[#ea638c] dark:text-[#72ddf7] mr-2 sm:mr-3" />
            Professional Certifications
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${1200 + index * 100}ms` }}
              >
                <div className="h-32 sm:h-36 bg-gray-100 dark:bg-slate-700 overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500"><Award size={32} /></div>`;
                    }}
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-sm sm:text-base leading-tight">{cert.name}</h4>
                  <p className="text-[#ea638c] dark:text-[#72ddf7] font-semibold mb-2 text-sm sm:text-base">{cert.issuer}</p>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span className="text-sm">{cert.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;