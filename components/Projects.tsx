import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../types';

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "T-Rec (Tourism Recomendation)",
    description: "Development of a model for the “T-Rec” mobile application, designed as a tourist attraction recommendation system for tourists. This model was built using Python technology with a Natural Language Processing (NLP) approach to generate recommendations that are relevant and tailored to user preferences.",
    techStack: ["Python", "Natural Language Processing"],
    imageUrl: "/trec.png",
    demoLink: "https://www.linkedin.com/posts/ro-uf-aufalin-al-ghoitsal-3606a0221_bangkitelevatorpitch-lifeatbangkit-bangkitacademy-activity-7142347539734798336-fVEc?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAACJCRrEBvxF3VIHEGmXuyMmez_pWhR3aOX0",
    repoLink: "https://github.com/RoufAufalin/T-Rec-repository"
  },
  {
    id: 2,
    title: "Arabica Coffee Grade Classification Based on E-Nose",
    description: "Development of a classification model to detect the grade of Arabica coffee based on aroma using an Electronic Nose device, with the application of the K-Nearest Neighbor (KNN) and Support Vector Machine (SVM) algorithms as machine learning methods to improve the accuracy of coffee quality identification.",
    techStack: ["Python", "KNN", "SVM", "PCA", "LDA","C++(Arduino)","Electronic Nose"],
    imageUrl: "/enose.jpeg",
    demoLink: "#",
    repoLink: "https://colab.research.google.com/drive/1zxqd03FCexU0rkOnD6Xw1RSZ5SjsYp0q?usp=sharing"
  },
  {
    id: 3,
    title: "Heal Care",
    description: "Development of an online pharmacy website designed to make it easier for patients to order medicines online based on recommendations from trusted doctors and pharmacists, making the purchasing process more practical, secure, and tailored to medical needs.",
    techStack: ["Laravel", "SCSS", "Vite", "Figma"],
    imageUrl: "/healcare.png",
    demoLink: "#",
    repoLink: "https://github.com/Ilhamhibatul/heal-care"
  },
  {
    id: 4,
    title: "Agroinvity",
    description: "Website development designed to make it easier for farmers to record their income and sales of agricultural products in a structured and well-documented manner, so that the financial management of farming businesses becomes more efficient, accurate, and transparent.",
    techStack: ["Laravel", "Bootstrap", "Figma"],
    imageUrl: "/agro.png",
    demoLink: "https://www.figma.com/proto/f3VmQLFZD1zkhWMNUEDtYo/Agroinvity-Mockup?page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2&t=TyZ85Q0GwHcugetj-1",
    repoLink: "https://github.com/RahadyanRizqy/Agroinvity-laravel"
  },
  {
    id: 5,
    title: "BrahmaTech Projects",
    description: "A collection of various design projects undertaken for a number of major clients who have entrusted their design needs to us, as a form of commitment to delivering professional, creative, and high-quality work.",
    techStack: ["Figma", "Canva"],
    imageUrl: "/brahma.png",
    demoLink: "https://drive.google.com/file/d/1gDwvAOdhaOG5B12S28VbDVgNNhencb1Z/view?usp=sharing",
    repoLink: "https://www.instagram.com/brahmatech_/"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Projects</h2>
          <p className="text-slate-600 dark:text-slate-400">Some of the best work I've ever done.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 group"
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <a href={project.demoLink} className="p-2 bg-white rounded-full text-slate-900 hover:bg-primary-500 hover:text-white transition-colors" title="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.repoLink} className="p-2 bg-white rounded-full text-slate-900 hover:bg-primary-500 hover:text-white transition-colors" title="View Code">
                    <Github size={20} />
                  </a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;