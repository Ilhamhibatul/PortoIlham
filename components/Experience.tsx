import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { ExperienceItem } from '../types';

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Freelance Creative Designer",
    company: "BrahmaTech",
    period: "2024 - Now",
    description: "Provided end-to-end creative solutions and commercial visual designs for diverse corporate clients. Translated client business requirements into high-quality visual outputs utilizing Figma, Canva, and Adobe Photoshop, ensuring brand alignment and targeted message delivery. "
  },
  {
    id: 2,
    role: "Artificial Intelligence Laboratory Practicum Assistant Team",
    company: "Faculty of Computer Science, University of Jember ",
    period: "2025",
    description: "Led and supervised a class of 18 students in executing complex digital signal processing practicums, ensuring a 100% completion rate of the lab curriculum. Evaluated student performance, provided technical troubleshooting assistance, and simplified advanced engineering concepts to improve student comprehension and analytical skills."
  },
  {
    id: 3,
    role: "Lead Front-End Web Developer (Capstone) ",
    company: "PT Educa Sisfomedia Indonesia (Gamelab.ID) ",
    period: "2024",
    description: "Developed 5+ responsive web interfaces using HTML, CSS, Bootstrap, and SASS. Implemented interactive frontend logic using JavaScript, jQuery, Vue.js, and React.js. Collaborated with a team of developers and designers to complete 1 major capstone project on schedule. Applied clean code practices, reducing code redundancy and improving maintainability. Optimized UI performance, improving page load speed and user experience."
  },
  {
    id: 4,
    role: "Machine Learning Cohort",
    company: "Bangkit Academy 2023 Batch 2",
    period: "2023 - 2024",
    description: "Directed a cross-functional team of 5 members to design and deploy T-Rec, an AIpowered tourism recommendation mobile application, successfully achieving the Top 50 Product-Based Capstone Project nationwide. Managed end-to-end product lifecycle, from ideation and dataset preparation to algorithm integration (Machine Learning) and final pitch deck presentation, demonstrating strong product management and strategic planning capabilities.  "
  },
  {
    id: 5,
    role: "President",
    company: "Himpunan Mahasiswa Informatika",
    period: "Jan 2024 - Dec 2024",
    description: "Led and managed 48 active board members across multiple divisions. Successfully executed 15+ strategic programs with an average 95% success rate. Managed annual organizational budget of IDR 10+ million. Represented and communicated with 500+ active students and faculty stakeholders. Mediated student aspirations and coordinated institutional collaborations."
  },
  {
    id: 6,
    role: "Staff of PSDM",
    company: "Himpunan Mahasiswa Informatika",
    period: "Jan 2023 - Dec 2023",
    description: "Mentored new staff members, ensuring smooth knowledge transfer. Helped design recruitment evaluation standards for new members. Improved training methods, increasing participation by 20%. Led small teams during cadreization events. Assisted in planning and executing HR development programs. "
  },
  {
    id: 7,
    role: "Staff of PSDM",
    company: "Himpunan Mahasiswa Informatika",
    period: "Jan 2022 - Dec 2022",
    description: "Assisted in organizing soft-skill and bonding programs for students. Managed membership database with 100% administrative accuracy. Participated in screening candidates during open recruitment. Facilitated student orientation sessions.  Collaborated with teams to execute HR programs successfully. "
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-800/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Experience</h2>
          <div className="w-20 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 transform -translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative flex items-center justify-between mb-12 last:mb-0 md:flex-row flex-col ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 border-4 border-white dark:border-slate-800 flex items-center justify-center z-10">
                <Briefcase size={14} className="text-primary-600 dark:text-primary-400" />
              </div>

              {/* Empty Space for alignment */}
              <div className="w-full md:w-5/12 hidden md:block"></div>

              {/* Content Card */}
              <div className="w-full md:w-5/12 pl-12 md:pl-0">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all">
                  <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold text-primary-600 bg-primary-50 dark:bg-primary-900/20 rounded-full">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                  <h4 className="text-md text-slate-600 dark:text-slate-400 font-medium mb-3">{exp.company}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;