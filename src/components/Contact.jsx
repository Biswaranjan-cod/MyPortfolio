import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, User, MessageCircle, Sparkles, ArrowRight, Github, Linkedin } from 'lucide-react';
import GradientBackground from './GradientBackground';
import ContactParticles from './ContactParticles';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:sbiswaranjan914@gmail.com?subject=${subject}&body=${body}`;
    
    try {
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Me',
      value: 'sbiswaranjan914@gmail.com',
      link: 'mailto:sbiswaranjan914@gmail.com',
      description: 'Send me an email anytime',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      icon: Phone,
      title: 'Call Me',
      value: '+91 8480676554',
      link: 'tel:+918480676554',
      description: 'Available for calls',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Bhubaneswar, Odisha',
      link: '#',
      description: 'Based in India',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'Biswaranjan-cod',
      link: 'https://github.com/Biswaranjan-cod',
      description: 'Check out my repositories',
      color: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/30'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/biswaranjan-sahoo-69b319335/',
      description: 'Professional network',
      color: 'from-blue-600 to-blue-800',
      bgColor: 'bg-blue-600/10',
      borderColor: 'border-blue-600/30'
    }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-slate-900 relative overflow-hidden">
      <GradientBackground />
      <ContactParticles />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-yellow-400 mr-2 xs:mr-3 animate-pulse" />
            <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black">
              Let's <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Connect</span>
            </h2>
            <Sparkles className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-yellow-400 ml-2 xs:ml-3 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl text-gray-300 font-semibold max-w-4xl mx-auto px-1 xs:px-2 sm:px-4 leading-relaxed">
            Ready to bring your ideas to life? Let's discuss your next project and create something amazing together!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 xl:gap-20">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10 order-2 lg:order-1">
            {/* Intro Card */}
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 lg:p-10 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl sm:rounded-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-3 xs:mb-4 sm:mb-6">
                  <div className="p-2 xs:p-2.5 sm:p-3 md:p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg xs:rounded-xl sm:rounded-2xl mr-3 xs:mr-4 sm:mr-6">
                    <MessageCircle className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white">Let's Talk!</h3>
                </div>
                <p className="text-gray-300 font-medium leading-relaxed text-xs xs:text-sm sm:text-base lg:text-lg mb-4 xs:mb-5 sm:mb-6 md:mb-8">
                  I'm always excited to discuss new opportunities, innovative projects, or just have a friendly chat about technology and development.
                </p>
                <div className="flex flex-wrap gap-1.5 xs:gap-2 sm:gap-3">
                  <span className="px-2 xs:px-2.5 sm:px-3 py-1 xs:py-1.5 sm:py-2 bg-blue-500/20 text-blue-300 rounded-full text-[9px] xs:text-[10px] sm:text-xs font-medium border border-blue-500/30">Available for Projects</span>
                  <span className="px-2 xs:px-2.5 sm:px-3 py-1 xs:py-1.5 sm:py-2 bg-green-500/20 text-green-300 rounded-full text-[9px] xs:text-[10px] sm:text-xs font-medium border border-green-500/30">Quick Response</span>
                  <span className="px-2 xs:px-2.5 sm:px-3 py-1 xs:py-1.5 sm:py-2 bg-purple-500/20 text-purple-300 rounded-full text-[9px] xs:text-[10px] sm:text-xs font-medium border border-purple-500/30">Free Consultation</span>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 xs:gap-4 sm:gap-6">
              {contactInfo.map((info, index) => (
                info.title === 'Location' ? (
                  <div
                    key={index}
                    className="block group cursor-default"
                  >
                    <div className={`${info.bgColor} ${info.borderColor} border-2 rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl sm:rounded-2xl" style={{ background: `linear-gradient(135deg, ${info.color.split(' ')[1]}, ${info.color.split(' ')[3]})` }}></div>
                      <div className="relative z-10 flex items-center">
                        <div className={`p-2 xs:p-2.5 sm:p-3 md:p-4 lg:p-5 bg-gradient-to-r ${info.color} rounded-lg xs:rounded-xl sm:rounded-2xl mr-3 xs:mr-4 sm:mr-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <info.icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-0.5 xs:mb-1 sm:mb-2 group-hover:text-blue-400 transition-colors duration-300">
                            {info.title}
                          </h4>
                          <p className="text-gray-300 font-semibold text-xs xs:text-sm sm:text-base lg:text-lg mb-0.5 xs:mb-1">
                            {info.value}
                          </p>
                          <p className="text-gray-400 text-[10px] xs:text-xs sm:text-sm lg:text-base">
                            {info.description}
                          </p>
                        </div>
                        <MapPin className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="block group"
                  >
                    <div className={`${info.bgColor} ${info.borderColor} border-2 rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 lg:p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl sm:rounded-2xl" style={{ background: `linear-gradient(135deg, ${info.color.split(' ')[1]}, ${info.color.split(' ')[3]})` }}></div>
                      <div className="relative z-10 flex items-center">
                        <div className={`p-2 xs:p-2.5 sm:p-3 md:p-4 lg:p-5 bg-gradient-to-r ${info.color} rounded-lg xs:rounded-xl sm:rounded-2xl mr-3 xs:mr-4 sm:mr-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <info.icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-0.5 xs:mb-1 sm:mb-2 group-hover:text-blue-400 transition-colors duration-300">
                            {info.title}
                          </h4>
                          <p className="text-gray-300 font-semibold text-xs xs:text-sm sm:text-base lg:text-lg mb-0.5 xs:mb-1">
                            {info.value}
                          </p>
                          <p className="text-gray-400 text-[10px] xs:text-xs sm:text-sm lg:text-base">
                            {info.description}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
                      </div>
                    </div>
                  </a>
                )
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 lg:p-10 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl sm:rounded-3xl"></div>
              
              <div className="relative z-20">
                <div className="flex items-center mb-4 xs:mb-5 sm:mb-6 md:mb-8">
                  <div className="p-2 xs:p-2.5 sm:p-3 md:p-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg xs:rounded-xl sm:rounded-2xl mr-3 xs:mr-4 sm:mr-6">
                    <Send className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white">Send Message</h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-3 xs:space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-4 sm:gap-6">
                    <div className="group">
                      <label htmlFor="name" className="block text-xs xs:text-sm sm:text-base lg:text-lg font-bold text-gray-300 mb-1.5 xs:mb-2 sm:mb-3 group-focus-within:text-blue-400 transition-colors duration-200">
                        <User className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 inline mr-1.5 xs:mr-2" />
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3 xs:px-4 sm:px-5 lg:px-6 py-2.5 xs:py-3 sm:py-4 lg:py-5 bg-slate-900/80 border-2 border-slate-600 rounded-lg xs:rounded-xl sm:rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 text-xs xs:text-sm sm:text-base lg:text-lg hover:border-slate-500 group-hover:border-blue-400"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="email" className="block text-xs xs:text-sm sm:text-base lg:text-lg font-bold text-gray-300 mb-1.5 xs:mb-2 sm:mb-3 group-focus-within:text-blue-400 transition-colors duration-200">
                        <Mail className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 inline mr-1.5 xs:mr-2" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-3 xs:px-4 sm:px-5 lg:px-6 py-2.5 xs:py-3 sm:py-4 lg:py-5 bg-slate-900/80 border-2 border-slate-600 rounded-lg xs:rounded-xl sm:rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 text-xs xs:text-sm sm:text-base lg:text-lg hover:border-slate-500 group-hover:border-blue-400"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label htmlFor="subject" className="block text-xs xs:text-sm sm:text-base lg:text-lg font-bold text-gray-300 mb-1.5 xs:mb-2 sm:mb-3 group-focus-within:text-blue-400 transition-colors duration-200">
                      <MessageCircle className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 inline mr-1.5 xs:mr-2" />
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-3 xs:px-4 sm:px-5 lg:px-6 py-2.5 xs:py-3 sm:py-4 lg:py-5 bg-slate-900/80 border-2 border-slate-600 rounded-lg xs:rounded-xl sm:rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 text-xs xs:text-sm sm:text-base lg:text-lg hover:border-slate-500 group-hover:border-blue-400"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div className="group">
                    <label htmlFor="message" className="block text-xs xs:text-sm sm:text-base lg:text-lg font-bold text-gray-300 mb-1.5 xs:mb-2 sm:mb-3 group-focus-within:text-blue-400 transition-colors duration-200">
                      <Send className="w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 inline mr-1.5 xs:mr-2" />
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-3 xs:px-4 sm:px-5 lg:px-6 py-2.5 xs:py-3 sm:py-4 lg:py-5 bg-slate-900/80 border-2 border-slate-600 rounded-lg xs:rounded-xl sm:rounded-2xl text-white placeholder-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 resize-none text-xs xs:text-sm sm:text-base lg:text-lg hover:border-slate-500 group-hover:border-blue-400"
                      placeholder="Tell me about your project or just say hello! I'd love to hear from you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center space-x-2 xs:space-x-3 sm:space-x-4 px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 py-3 xs:py-3.5 sm:py-4 md:py-5 lg:py-6 rounded-lg xs:rounded-xl sm:rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 text-xs xs:text-sm sm:text-base lg:text-lg shadow-2xl ${
                      isSubmitting
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 hover:shadow-purple-500/25'
                    } text-white relative overflow-hidden group`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 border-b-2 border-white"></div>
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform duration-300" />
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  {submitStatus === 'success' && (
                    <div className="text-center p-3 xs:p-4 sm:p-6 bg-green-500/20 border border-green-500/30 rounded-lg xs:rounded-xl sm:rounded-2xl">
                      <div className="text-green-400 font-bold text-xs xs:text-sm sm:text-base lg:text-lg mb-1 xs:mb-2">
                        🎉 Email client opened successfully!
                      </div>
                      <p className="text-green-300 text-[10px] xs:text-xs sm:text-sm">
                        Your email client should now be open with the message pre-filled. Please send the email to complete your message.
                      </p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="text-center p-3 xs:p-4 sm:p-6 bg-red-500/20 border border-red-500/30 rounded-lg xs:rounded-xl sm:rounded-2xl">
                      <div className="text-red-400 font-bold text-xs xs:text-sm sm:text-base lg:text-lg mb-1 xs:mb-2">
                        ❌ Unable to open email client
                      </div>
                      <p className="text-red-300 text-[10px] xs:text-xs sm:text-sm">
                        Please contact me directly at sbiswaranjan914@gmail.com or try the email button above.
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 xs:mt-10 sm:mt-12 md:mt-16 lg:mt-20">
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 lg:p-10 border border-slate-700/50 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-2xl sm:rounded-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 xs:mb-3 sm:mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-gray-400 mb-4 xs:mb-5 sm:mb-6 md:mb-8 leading-relaxed text-xs xs:text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                Let's turn your ideas into reality! Whether it's a web application, mobile app, or custom solution, 
                I'm here to help you build something extraordinary.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 xs:gap-4 sm:gap-6 justify-center items-center">
                <a
                  href="mailto:sbiswaranjan914@gmail.com"
                  className="inline-flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 xs:px-5 sm:px-6 md:px-8 py-2.5 xs:py-3 sm:py-4 rounded-lg xs:rounded-xl sm:rounded-2xl text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-xs xs:text-sm sm:text-base lg:text-lg group"
                >
                  <Mail className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                  <span>Email Me Now</span>
                </a>
                <a
                  href="tel:+918480676554"
                  className="inline-flex items-center space-x-1.5 xs:space-x-2 sm:space-x-3 border-2 border-slate-600 hover:border-white hover:bg-white/10 px-4 xs:px-5 sm:px-6 md:px-8 py-2.5 xs:py-3 sm:py-4 rounded-lg xs:rounded-xl sm:rounded-2xl text-gray-300 hover:text-white font-semibold transition-all duration-300 transform hover:scale-105 text-xs xs:text-sm sm:text-base lg:text-lg group"
                >
                  <Phone className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                  <span>Call Me</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;