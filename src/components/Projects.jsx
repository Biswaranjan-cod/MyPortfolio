import React from 'react';
import { ExternalLink, Code, Database, Smartphone, Globe, ShoppingCart, MessageSquare, Github, FolderOpen, Sparkles } from 'lucide-react';
import GradientBackground from './GradientBackground';
import ProjectParticles from './ProjectParticles';

const Projects = () => {
  const projects = [
    {
      title: 'Portfolio',
      description:
        'Frontend Developer with hands-on experience in building responsive and user-friendly web applications using React.js and Tailwind CSS. Skilled in developing reusable components, implementing mobile-first designs, and creating clean, modern UI interfaces. Experienced in working with JavaScript, React Hooks, and frontend best practices, with a strong focus on performance, accessibility, and maintainable code. Passionate about continuous learning and contributing to real-world frontend projects.',
      image:
        'https://rapyd.cloud/blog/wp-content/uploads/2024/05/02-6-1024x544.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT'],
      liveUrl: 'https://extraordinary-chimera-fdca85.netlify.app',
      category: 'Web App',
      icon: MessageSquare,
    },
    {
     title: 'Instagram Login Page Clone',
      description:
        'Developed a responsive Instagram-style login page using React.js and Tailwind CSS, focusing on clean UI design and smooth user interaction. The project replicates core Instagram authentication interface elements such as login, signup navigation, and external authentication links. Emphasis was placed on component-based architecture, mobile-first design, and modern frontend best practices.',
      image:
        'https://www.shutterstock.com/image-photo/instagram-login-page-pc-editorial-260nw-2665252361.jpg',
      technologies: ['React', 'Tailwind CSS', 'React Hooks', 'Vite'],
      liveUrl: 'https://extraordinary-chimera-fdca85.netlify.app',
      category: 'Frontend Project',
      icon: ShoppingCart,
    },
    {
     title: 'Khana-app',
      description:
        'Developed a responsive food ordering application (Khana App) using React.js and Tailwind CSS. The application focuses on modern frontend development, clean UI design, and smooth user interactions. It allows users to browse food items, view details, and interact with a visually appealing, mobile-first interface.',
      image:
        'https://www.drazetech.com/assets/img/food_clone/food_clone_food_delivery.webp',
      technologies: ['React', 'Tailwind CSS', 'React Hooks', 'Vite'],
      liveUrl: 'https://khana-app.vercel.app/',
      category: 'Frontend Project',
      icon: ShoppingCart,
    },
   
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-800/50 relative overflow-hidden">
      <GradientBackground />
      <ProjectParticles />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <FolderOpen className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-orange-400 mr-2 xs:mr-3 animate-pulse" />
            <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black">
              Featured <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
            </h2>
            <Code className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-cyan-400 ml-2 xs:ml-3 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 font-semibold max-w-4xl mx-auto px-1 xs:px-2 sm:px-4 leading-relaxed">
            Here are some of the projects I've worked on, showcasing my expertise in MERN stack development and modern web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900/50 rounded-md xs:rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 group hover:transform hover:scale-105 hover:shadow-2xl relative z-10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-32 xs:h-36 sm:h-44 md:h-52 lg:h-60 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-1.5 xs:top-2 sm:top-3 left-1.5 xs:left-2 sm:left-3">
                  <span className="flex items-center space-x-0.5 xs:space-x-1 sm:space-x-1.5 px-1 xs:px-1.5 sm:px-2 py-0.5 xs:py-1 bg-blue-500/90 backdrop-blur-sm text-white text-[9px] xs:text-[10px] sm:text-xs rounded-full font-medium">
                    <project.icon className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3" />
                    <span className="hidden sm:inline">{project.category}</span>
                  </span>
                </div>
              </div>

              <div className="p-3 xs:p-4 sm:p-6 lg:p-8 relative z-20">
                <h3 className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-1.5 xs:mb-2 sm:mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-2 xs:mb-3 sm:mb-4 leading-relaxed text-[10px] xs:text-xs sm:text-sm lg:text-base line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 xs:gap-1.5 sm:gap-2 mb-3 xs:mb-4 sm:mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-1 xs:px-1.5 sm:px-2 py-0.5 bg-gray-800/80 text-blue-300 text-[9px] xs:text-[10px] sm:text-xs rounded-full border border-gray-700 hover:border-blue-500/50 transition-colors duration-200 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-2 xs:gap-3 sm:gap-4 relative z-30">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 xs:space-x-1.5 text-blue-400 hover:text-blue-300 transition-all duration-200 text-[10px] xs:text-xs sm:text-sm font-medium group/link cursor-pointer hover:underline hover:scale-105 bg-blue-500/10 hover:bg-blue-500/20 px-1.5 xs:px-2 py-0.5 xs:py-1 rounded border border-blue-500/30 hover:border-blue-400 relative z-40"
                  >
                    <ExternalLink className="w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-4 sm:h-4 group-hover/link:scale-110 transition-transform duration-200" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          <a
            href="https://github.com/Biswaranjan-cod"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 xs:space-x-1.5 sm:space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-3 xs:px-4 sm:px-6 lg:px-8 py-2 xs:py-2.5 sm:py-3 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-[10px] xs:text-xs sm:text-sm lg:text-base relative z-30"
          >
            <Github className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
            <span>View All Projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;