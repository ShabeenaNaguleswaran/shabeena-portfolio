import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Wrench, Users, Flame } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    {
      category: 'Languages',
      icon: <Code className="text-brand-blue" size={24} />,
      skills: ['Python', 'Java', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frameworks',
      icon: <Server className="text-brand-purple" size={24} />,
      skills: ['React', 'React Native', 'Spring Boot'],
    },
    {
      category: 'Web',
      icon: <Flame className="text-pink-500" size={24} />,
      skills: ['HTML', 'CSS'],
    },
    {
      category: 'Tools',
      icon: <Wrench className="text-teal-400" size={24} />,
      skills: ['Git', 'GitHub'],
    },
  ];

  const softSkills = [
    'Leadership',
    'Team Collaboration',
    'Problem Solving',
    'Time Management',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand-blue/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-brand-blue mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="p-2 bg-brand-blue/10 rounded-lg"><Code size={20} className="text-brand-blue" /></span>
              Technical Skills
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {technicalSkills.map((section, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="glass-card p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {section.icon}
                    <h4 className="text-xl font-medium">{section.category}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="p-2 bg-brand-purple/10 rounded-lg"><Users size={20} className="text-brand-purple" /></span>
              Soft Skills
            </h3>
            
            <div className="glass-card p-8 h-full">
              <div className="flex flex-col gap-6">
                {softSkills.map((skill, idx) => (
                  <motion.div key={idx} variants={itemVariants} className="w-full">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-200">{skill}</span>
                      <span className="text-brand-purple font-mono font-medium">100%</span>
                    </div>
                    <div className="w-full h-2.5 bg-brand-dark rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-brand-blue to-brand-purple rounded-full"
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
