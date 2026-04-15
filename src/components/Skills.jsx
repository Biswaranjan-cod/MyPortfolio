import React from 'react';
import { Code2, Zap } from 'lucide-react';
import GradientBackground from './GradientBackground';
import TechParticles from './TechParticles';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: '⚛️' },
        { name: 'JavaScript', icon: '🟨' },
        { name: 'HTML5/CSS3', icon: '🌐' },
        { name: 'Tailwind CSS', icon: '🎨' }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git/GitHub', icon: '📝' },
        { name: 'AWS', icon: '☁️' },
        { name: 'VS Code', icon: '💻' },
        { name: 'Terminal', icon: '⌨️' },
        { name: 'ChatGPT', icon: '🤖' },
        { name: 'MS Office', icon: '📊' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-16 md:py-20 lg:py-24 bg-slate-900 relative overflow-hidden">
      
      {/* Background Effects */}
      <GradientBackground />
      <TechParticles />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center mb-6">
            <Code2 className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-green-400 mr-3 animate-pulse" />
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black">
              Technical <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
            </h2>

            <Zap className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-yellow-400 ml-3 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 font-semibold max-w-3xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex} 
              className="bg-gray-800/50 rounded-xl p-6 md:p-8 lg:p-10 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl"
            >
              
              {/* Category Title */}
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 md:mb-8 text-center">
                {category.title}
              </h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="group bg-gray-900/50 rounded-lg p-4 sm:p-5 md:p-6 lg:p-7 border border-gray-600 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
                      
                      {/* Icon */}
                      <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300">
                        {skill.icon}
                      </span>

                      {/* Name */}
                      <span className="text-gray-300 font-bold text-xs sm:text-sm md:text-base lg:text-lg">
                        {skill.name}
                      </span>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;