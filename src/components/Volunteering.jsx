import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Volunteering = () => {
  const volunteerRoles = [
    {
      id: 1,
      role: 'Logistics Volunteer',
      event: 'Sherlock 3.0',
      organization: 'IEEE WIE',
      year: '2026',
    },
    {
      id: 2,
      role: 'Member / Volunteer',
      event: 'St. John Ambulance',
      organization: "Vembadi Girls' High School",
      year: '',
    },
  ];

  return (
    <section id="volunteering" className="py-24 relative z-10 w-full overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-y-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-3 justify-center">
            <span className="text-gradient">Volunteering</span> <Heart className="text-pink-500 fill-pink-500/20" size={36} />
          </h2>
          <div className="w-20 h-1 bg-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {volunteerRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-6 border-l-4 border-l-pink-500 flex flex-col hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-white/5 rounded-full text-pink-400">
                  <Heart size={20} />
                </div>
                {role.year && (
                  <span className="text-xs font-mono px-2 py-1 bg-white/5 rounded-full text-gray-400">
                    {role.year}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">
                {role.role}
              </h3>
              <p className="text-lg font-medium text-gray-300 mb-2">
                {role.event}
              </p>
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center">
                <span className="text-sm font-semibold text-brand-purple uppercase tracking-wider">
                  {role.organization}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Volunteering;
