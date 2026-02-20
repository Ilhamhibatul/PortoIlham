import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-800/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
            <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              {/* Bagian gambar yang diperbarui */}
              <img 
                src="/tentangsaya.jpg" 
                alt="Foto Profil Ilham Hibatul Wafi" 
                className="w-full h-auto rounded-2xl shadow-lg rotate-3 hover:rotate-0 transition-transform duration-300 object-cover"
              />
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Hello, I’m Ilham Hibatul Wafi, an Informatics graduate with many experience in software development, machine learning, and web technologies. I have built responsive web applications using modern frameworks such as React.js and Laravel, and developed AI-based solutions through intensive programs and real-world projects. My technical foundation allows me to solve problems efficiently and deliver scalable digital solutions.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                I am a detail-oriented problem solver who enjoys tackling technical challenges and collaborating with diverse teams. I am open to opportunities in software engineering, AI, data, or web development roles where I can contribute, grow, and create meaningful impact.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div>
                  <h4 className="font-bold text-2xl text-slate-900 dark:text-white">2+</h4>
                  <span className="text-slate-500 dark:text-slate-400">Years of Experience</span>
                </div>
                <div>
                  <h4 className="font-bold text-2xl text-slate-900 dark:text-white">10+</h4>
                  <span className="text-slate-500 dark:text-slate-400">Project Completed</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;