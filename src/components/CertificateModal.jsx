import React from 'react';
import { X, Download, ExternalLink, Award } from 'lucide-react';

const CertificateModal = ({ isOpen, onClose, certificate }) => {
  if (!isOpen || !certificate) return null;

  const handleDownload = () => {
    // Create a temporary link to download the certificate
    const link = document.createElement('a');
    link.href = certificate.image;
    link.download = `${certificate.title.replace(/\s+/g, '_')}_Certificate.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      {/* Modal Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`modal-particle-${i}`}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particleMove ${3 + i * 0.2}s linear infinite`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>

      {/* Modal Content */}
      <div className="relative bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-md rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-slate-700/50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-700/50 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{certificate.title}</h3>
              <p className="text-gray-400 text-sm">{certificate.company}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors duration-200 group"
          >
            <X className="w-6 h-6 text-gray-400 group-hover:text-white" />
          </button>
        </div>

        {/* Certificate Image */}
        <div className="p-4 sm:p-6">
          <div className="relative bg-white rounded-lg overflow-hidden shadow-2xl">
            <img
              src={certificate.image}
              alt={`${certificate.title} Certificate`}
              className="w-full h-auto max-h-[60vh] object-contain"
              onError={(e) => {
                e.target.src = "https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=800";
              }}
            />
            {/* Certificate overlay info */}
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
              <p className="text-white text-sm font-medium">{certificate.duration}</p>
              <p className="text-gray-300 text-xs">{certificate.startDate} - {certificate.endDate}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row gap-3 p-4 sm:p-6 border-t border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-6 py-3 rounded-lg text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Download className="w-5 h-5" />
            <span>Download Certificate</span>
          </button>
          <button
            onClick={() => window.open(certificate.image, '_blank')}
            className="flex items-center justify-center space-x-2 border-2 border-slate-600 hover:border-white hover:bg-white/10 px-6 py-3 rounded-lg text-gray-300 hover:text-white font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <ExternalLink className="w-5 h-5" />
            <span>View Full Size</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;