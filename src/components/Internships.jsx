import React from 'react';
import { Code, Server, Calendar, Award, CheckCircle, Briefcase, Star } from 'lucide-react';
import GradientBackground from './GradientBackground';
import WorkParticles from './WorkParticles';
import CertificateModal from './CertificateModal';

const Internships = () => {
  const [selectedCertificate, setSelectedCertificate] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleViewCertificate = (internship) => {
    setSelectedCertificate({
      title: internship.title,
      company: internship.company,
      duration: internship.duration,
      startDate: internship.startDate,
      endDate: internship.endDate,
      image: internship.certificateImage
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCertificate(null);
  };

  const internships = [
    {
      title: 'Frontend Developer Internship',
      company: 'Tech Company',
      duration: '3 Months',
      startDate: 'January 2024',
      endDate: 'March 2024',
      status: 'Completed',
      description: 'Completed comprehensive frontend development internship focusing on modern web technologies and responsive design principles.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      certificateImage: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'Built responsive web applications using React.js',
        'Implemented modern CSS techniques and animations',
        'Developed interactive user interfaces with JavaScript',
        'Learned best practices for frontend development'
      ]
    },
    {
      title: 'Backend Developer Internship',
      company: 'Tech Solutions',
      duration: '3 Months',
      startDate: 'April 2024',
      endDate: 'June 2024',
      status: 'Completed',
      description: 'Gained hands-on experience in backend development, database management, and API development using modern technologies.',
      technologies: ['Node.js', 'Express.js', 'MongoDB'],
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      certificateImage: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'Developed RESTful APIs using Node.js and Express.js',
        'Designed and implemented MongoDB database schemas',
        'Implemented user authentication and authorization',
        'Learned server-side development best practices'
      ]
    }
  ];

  return (
    <section id="internships" className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-slate-900 relative overflow-hidden">
      <GradientBackground />
      <WorkParticles />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400 mr-3 animate-pulse" />
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black">
              My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Internships</span>
            </h2>
            <Star className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400 ml-3 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-gray-300 font-semibold max-w-4xl mx-auto px-2 sm:px-4 leading-relaxed">
            Practical experience gained through comprehensive internship programs in frontend and backend development
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-16">
          {internships.map((internship, index) => (
            <div
              key={index}
              className="bg-gray-800/50 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 group hover:transform hover:scale-105 hover:shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4 sm:mb-6 md:mb-8">
                <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-6">
                  <div className={`p-2 xs:p-3 sm:p-4 lg:p-5 bg-gradient-to-r ${internship.color} rounded-md sm:rounded-lg md:rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                    <internship.icon className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg xs:text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2">
                      {internship.title}
                    </h3>
                    <p className="text-gray-400 text-xs xs:text-sm sm:text-base lg:text-lg font-medium">
                      {internship.company}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1 sm:space-y-2">
                  <span className="flex items-center space-x-1 xs:space-x-1.5 sm:space-x-2 px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-green-500/20 text-green-300 rounded-full text-xs xs:text-xs sm:text-sm font-medium">
                    <CheckCircle className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
                    <span>{internship.status}</span>
                  </span>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="flex items-center space-x-1 xs:space-x-1.5 sm:space-x-2 text-gray-400 text-xs xs:text-xs sm:text-sm font-medium">
                    <Calendar className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
                    <span>{internship.duration}</span>
                    </span>
                    <div className="text-right text-xs text-gray-500">
                      <div>{internship.startDate}</div>
                      <div>to {internship.endDate}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4 sm:mb-6 md:mb-8 leading-relaxed text-xs xs:text-sm sm:text-base lg:text-lg">
                {internship.description}
              </p>

              {/* Technologies */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h4 className="text-sm xs:text-base sm:text-lg lg:text-xl font-semibold text-white mb-2 sm:mb-3 md:mb-4">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5 xs:gap-2 sm:gap-3">
                  {internship.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-gray-900/50 text-blue-300 text-xs xs:text-xs sm:text-sm rounded-full border border-gray-600 hover:border-blue-500/50 transition-colors duration-200 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-sm xs:text-base sm:text-lg lg:text-xl font-semibold text-white mb-2 sm:mb-3 md:mb-4 flex items-center space-x-1.5 xs:space-x-2">
                  <Award className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-yellow-400" />
                  <span>Key Achievements</span>
                </h4>
                <ul className="space-y-1.5 xs:space-y-2 sm:space-y-3">
                  {internship.achievements.map((achievement, achievementIndex) => (
                    <li
                      key={achievementIndex}
                      className="flex items-start space-x-2 xs:space-x-3 text-gray-300 text-xs xs:text-sm sm:text-base lg:text-base"
                    >
                      <CheckCircle className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certificate Button */}
              <div className="mt-4 sm:mt-6 md:mt-8">
                <button
                  onClick={() => handleViewCertificate(internship)}
                  className="inline-flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-3 xs:px-4 sm:px-6 lg:px-8 py-2 xs:py-2.5 sm:py-3 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-xs xs:text-sm sm:text-base lg:text-lg group"
                >
                  <Award className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          <div className="bg-gray-800/50 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 border border-gray-700 max-w-4xl mx-auto">
            <h3 className="text-lg xs:text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3 md:mb-4">
              Ready for New Opportunities
            </h3>
            <p className="text-gray-400 mb-4 sm:mb-6 md:mb-8 leading-relaxed text-xs xs:text-sm sm:text-base lg:text-lg">
              With hands-on experience in both frontend and backend development, I'm excited to take on new challenges 
              and contribute to innovative projects. Let's build something amazing together!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 xs:px-6 sm:px-8 lg:px-10 py-2.5 xs:py-3 sm:py-4 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-xs xs:text-sm sm:text-base lg:text-lg"
            >
              <span>Let's Connect</span>
            </a>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isModalOpen}
        onClose={closeModal}
        certificate={selectedCertificate}
      />
    </section>
  );
};

export default Internships;