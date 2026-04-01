import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="relative bg-brand-darker pt-16 pb-8 border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-brand-purple to-transparent opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-brand-purple border border-white/10 hover:border-brand-purple/50 transition-all cursor-pointer mb-8 transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] animate-bounce"
        >
          <ArrowUp size={24} />
        </Link>
        
        <div className="flex gap-6 mb-8">
          <a
            href="https://www.linkedin.com/in/shabeena-nagulan/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-blue transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/ShabeenaNaguleswaran"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-purple transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
        </div>

        <p className="text-gray-500 text-sm flex items-center justify-center gap-2 font-medium">
          Designed & Built with <Heart size={14} className="text-pink-500 fill-pink-500" /> by <span className="text-white">Shabeena Naguleswaran</span>
        </p>
        <p className="text-gray-600 text-xs mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
