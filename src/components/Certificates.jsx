import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    { id: 1, title: 'Machine Learning for Beginners', issuer: 'Sololearn', year: '2026' },
    { id: 2, title: 'Prompt Engineering', issuer: 'Sololearn', year: '2026' },
    { id: 3, title: 'Data Analytics with AI', issuer: 'Sololearn', year: '2026' },
    { id: 4, title: 'Full Stack Development', issuer: 'TrendsEd', year: '2026' },
    { id: 5, title: 'Python for Programming', issuer: 'University of Jaffna CODL', year: '2024' },
  ];

  // Duplicate array for infinite scroll effect
  const scrollingCertificates = [...certificates, ...certificates, ...certificates];

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-brand-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Certificates & <span className="text-gradient">Courses</span>
          </h2>
          <div className="w-20 h-1 bg-brand-purple mx-auto rounded-full"></div>
        </motion.div>
      </div>

      <div className="relative flex overflow-hidden group">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 20,
            repeat: Infinity,
          }}
          className="flex gap-6 px-3 min-w-max"
        >
          {scrollingCertificates.map((cert, index) => (
            <div
              key={`${cert.id}-${index}`}
              className="w-80 md:w-96 glass-card p-6 flex flex-col items-start hover:bg-white/10 transition-colors border border-white/10 hover:border-brand-purple/50 group/card"
            >
              <div className="p-3 glass rounded-full mb-4 text-brand-purple">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover/card:text-brand-purple transition-colors">
                {cert.title}
              </h3>
              <div className="mt-auto space-y-1 w-full border-t border-white/10 pt-4">
                <div className="flex justify-between items-center w-full">
                  <span className="text-brand-blue font-medium text-sm">{cert.issuer}</span>
                  <span className="text-gray-400 font-mono text-xs px-2 py-1 bg-white/5 rounded-full">{cert.year}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient overlays for smooth edges */}
        <div className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-brand-darker to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-brand-darker to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Certificates;
