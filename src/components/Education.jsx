import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      id: 1,
      title: 'BSc (Hons) Computer Science',
      institution: 'Informatics Institute of Technology',
      affiliation: 'University of Westminster affiliate',
      status: 'Currently Reading',
      icon: <GraduationCap size={24} className="text-white" />,
      color: 'from-brand-blue to-brand-purple',
    },
    {
      id: 2,
      title: 'Secondary Education',
      institution: "J/Vembadi Girl's High School",
      details: (
        <>
          Advanced Level - Physical Science Stream | Result: <span className="inline-block px-1.5 py-0.5 ml-1 bg-brand-purple/20 text-brand-purple font-bold rounded-md border border-brand-purple/30 text-sm">BCS</span>
          <br />
          O/L: 6As, 2Bs, 1C
        </>
      ),
      icon: <BookOpen size={24} className="text-white" />,
      color: 'from-pink-500 to-brand-purple',
    },
  ];

  return (
    <section id="education" className="py-24 relative z-10 w-full overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Education <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-blue before:via-brand-purple before:to-pink-500 before:opacity-30">
          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              {/* Timeline Icon */}
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-darker bg-gradient-to-r ${item.color} shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10`}
              >
                {item.icon}
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-mono text-brand-purple font-semibold tracking-wider uppercase">
                    {item.status ? item.status : 'Completed'}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-lg text-brand-blue font-medium mb-2">
                    {item.institution}
                  </p>
                  {item.affiliation && (
                    <p className="text-gray-400 text-sm">
                      {item.affiliation}
                    </p>
                  )}
                  {item.details && (
                    <p className="text-gray-300 leading-relaxed mt-2 border-t border-white/10 pt-4">
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
