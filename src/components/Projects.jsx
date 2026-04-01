import React from 'react';
import { motion } from 'framer-motion';
import { Folder, ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AgroLink',
      year: '2026',
      description: 'A mobile app connecting farmers with investors, featuring responsive UI screens and backend API integration.',
      techStack: ['React Native', 'JavaScript', 'Git'],
      github: 'https://github.com/Tharusha-bit/agrolink-mobile',
      category: 'Mobile App',
    },
    {
      id: 2,
      title: 'Eco Pulse Website',
      year: '2025',
      description: 'Responsive website with Team Page, Feedback Form, and Content Page built using CSS Flexbox/Grid and JS form validation.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/ashfaq-ui/WEB-DEV-CW.git',
      category: 'Team Web Project',
    },
    {
      id: 3,
      title: 'Traffic Data Analysis',
      year: '2024',
      description: 'Processes traffic survey CSV files, validates input, analyzes vehicle counts, generates histograms, and features a custom GUI.',
      techStack: ['Python', 'CSV Processing', 'GUI'],
      github: 'https://github.com/ShabeenaNaguleswaran/python-csv.git',
      category: 'Python Application',
    },
    {
      id: 4,
      title: 'Portfolio Website',
      year: '2025',
      description: 'Responsive personal portfolio with interactive UI components, smooth scrolling, and dynamic animations.',
      techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com/ShabeenaNaguleswaran',
      category: 'Personal Project',
    },
  ];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)] flex flex-col h-full border hover:border-brand-purple/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-bl-[100px] z-0 transition-transform group-hover:scale-110"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 glass rounded-xl text-brand-blue group-hover:text-brand-purple transition-colors">
                    <Folder size={28} />
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                      aria-label="GitHub Repository"
                    >
                      <Github size={22} />
                    </a>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-brand-purple transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono px-2 py-1 bg-brand-blue/10 text-brand-blue border border-brand-blue/20 rounded-full">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-brand-purple/80 text-sm font-medium mb-4">
                    {project.category}
                  </p>
                  <p className="text-gray-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono text-gray-400"
                    >
                      {tech} {i < project.techStack.length - 1 && <span className="opacity-50 px-1">•</span>}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 text-center"
        >
          <a
            href="https://github.com/ShabeenaNaguleswaran"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-purple font-medium transition-colors border-b border-transparent hover:border-brand-purple pb-1"
          >
            View More on GitHub <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
