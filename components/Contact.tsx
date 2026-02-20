import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Contact Me</h2>
          <p className="text-slate-600 dark:text-slate-400">For further information, please contact me on social media.</p>
        </div>

        {/* Main Content Wrapper - Centered */}
        <div className="flex flex-col items-center max-w-2xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} // Diubah menjadi animasi vertikal
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full sm:w-fit space-y-8 bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm"
          >
            {/* Contact Info Items */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">Email</h4>
                  <p className="text-slate-600 dark:text-slate-400">ilhamhibatul9@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">Phone</h4>
                  <p className="text-slate-600 dark:text-slate-400">+62 851 5774 3760</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">Location</h4>
                  <p className="text-slate-600 dark:text-slate-400">Jawa Timur, Indonesia</p>
                </div>
              </div>
            </div>

            {/* Social Media Section - Centered */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Social Media</h4>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://www.instagram.com/wafi17_/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-800 dark:bg-slate-900 p-3 rounded-full hover:bg-pink-600 transition-colors text-white"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/ilham-hibatul-wafi-a155a4140/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-800 dark:bg-slate-900 p-3 rounded-full hover:bg-blue-600 transition-colors text-white"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://github.com/Ilhamhibatul" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-slate-800 dark:bg-slate-900 p-3 rounded-full hover:bg-slate-600 transition-colors text-white"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;