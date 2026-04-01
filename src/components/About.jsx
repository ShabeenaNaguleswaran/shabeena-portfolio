import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, GraduationCap, Award } from 'lucide-react';
import shabeenaPhoto from '../assets/shabeena-photo.jpeg';

const About = () => {
  const stats = [
    { id: 1, text: 'Projects', value: '4+', icon: <Code2 className="text-brand-purple" size={24} /> },
    { id: 2, text: 'Certificates', value: '5+', icon: <Award className="text-brand-purple" size={24} /> },
    { id: 3, text: 'Volunteer Roles', value: '2', icon: <User className="text-brand-purple" size={24} /> },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/3 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-full blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full glass border-[4px] border-brand-purple overflow-hidden flex items-center justify-center bg-brand-dark/50 shadow-[0_0_30px_rgba(139,92,246,0.6)] group">
                <img
                  src={shabeenaPhoto}
                  alt="Shabeena Naguleswaran"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%',
                  }}
                  className="transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full lg:w-2/3"
          >
            <div className="glass-card p-8 md:p-10 mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-white flex items-center gap-3">
                <GraduationCap className="text-brand-blue" />
                Devoted CS Undergraduate
              </h3>
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  I am a passionate Computer Science undergraduate specializing in software engineering and full-stack development. I enjoy taking complex problems and turning them into simple and beautiful interface designs.
                </p>
                <p>
                  With strong fundamentals in <strong className="text-white font-medium">Python</strong> and <strong className="text-white font-medium">Java</strong>, I have expanded my skillset to modern web and mobile frameworks like <strong className="text-white font-medium">React, React Native,</strong> and <strong className="text-white font-medium">Spring Boot</strong>. I am always eager to learn new technologies and apply them to build impactful software solutions.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="glass-card p-6 flex flex-col items-center justify-center text-center hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="bg-white/5 p-3 rounded-full mb-3">
                    {stat.icon}
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-1">{stat.value}</h4>
                  <p className="text-gray-400 text-sm font-medium">{stat.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
