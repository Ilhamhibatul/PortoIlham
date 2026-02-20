import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
    
      window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Text Content */}
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-6">
             Hi, What's Up? 🤙
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-slate-900 dark:text-white">
            I'm <span className="text-primary-600 dark:text-primary-500">Ilham Hibatul Wafi</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-600 dark:text-slate-300 mb-6">
            Software Engineer | AI & Machine Learning Enthusiast | Front-End Web Developer
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            I am an Informatics graduate with hands-on experience in software development, machine learning, and web technologies—building responsive web apps with React.js and Laravel and delivering AI solutions through intensive programs and real-world projects. I solve problems fast, ship scalable digital products, and collaborate effectively across teams, and I’m ready for roles in software engineering, AI, data, or web development where I can drive measurable impact.  
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#projects" 
              onClick={handleScrollToProjects}
              className="px-8 py-3.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              My Projects <ArrowRight size={20} />
            </a>
            <a href="/CV_Ilham_Hibatul_Wafi_Software_Engineer.pdf" 
            download="CV_Ilham_Hibatul_Wafi.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-8 py-3.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-400 dark:text-slate-300 font-medium transition-all flex items-center justify-center gap-2"
            >Download CV <Download size={20} />
            </a>
          </div>
        </motion.div>

        {/* Image/Illustration */}
        <motion.div 
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-purple-600 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            
            {/* --- UPDATE PADA BAGIAN BAWAH INI --- */}
            <img 
              src="/profile.png" 
              alt="Foto Profil Profesional" 
              className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-slate-800 shadow-2xl"
              loading="eager" 
            />
            {/* ----------------------------------- */}

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;