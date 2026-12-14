import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Github, Package, Wrench } from 'lucide-react';

const Projects = ({ id, isDarkMode }) => {
  const projects = [
    {
      title: 'Job and Internship Finding Platform',
      description:
        'A career-focused platform that helps job seekers discover opportunities, explore roles, and connect with employers through a clear and accessible application experience.',
      image: '/images/JobBridge.png',
      live: 'https://internship-job-finding-platform-five.vercel.app/',
      repo: 'https://github.com/Silitu-Agalu/Internship-Job-finding-platform',
      icon: Briefcase,
      accent: 'from-indigo-500/20 via-primary/10 to-transparent',
      number: '01',
    },
    {



      title: 'Spare Parts Management System',
      
      
      
      
      description:
        'A management system designed to organize spare parts inventory, keep track of stock records, and make equipment and parts information easier to maintain.',
      image: '/images/spare.png',
        icon: Package,
      accent: 'from-violet-500/20 via-secondary/10 to-transparent',
      number: '02',
      repo: 'https://github.com/Silitu-Agalu',
    },
    {
      title: 'Barber queue managment system',
      description:
        'A barbershop marketplace that helps customers discover nearby shops, explore available services and pricing, and book appointments, while giving barbers and shop owners tools to manage listings and availability.',
      image: '/images/barber.png',
      live: 'https://www.ethioketeros.com/shops',
      repo: 'https://github.com/chale21/barber_learnstartup.git',
      icon: Wrench,
      accent: 'from-blue-500/20 via-cyan-400/10 to-transparent',
      number: '03',
    },
    {
      title: 'Local Technician Management Platform',
      description:
        'A service hub that helps people find trusted local technicians, explore available services, and book and communicate with professionals for home and business needs.',
      image: '/images/localTechimage.png',
      icon: Wrench,
      accent: 'from-blue-500/20 via-cyan-400/10 to-transparent',
      number: '04',
    },
  ];

  return (
    <section
      id={id}
      aria-labelledby="projects-heading"
      className={`relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 ${
        isDarkMode ? 'bg-[#080D1B]' : 'bg-[#F7F8FC]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-10 right-0 h-72 w-72 max-w-[70vw] rounded-full blur-3xl pointer-events-none ${
          isDarkMode ? 'bg-primary/[0.08]' : 'bg-primary/[0.05]'
        }`}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14"
        >
          <p className="flex items-center gap-3 text-primary text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="h-px w-8 bg-primary/70" />
            Selected Work
          </p>
          <div className="grid md:grid-cols-[1fr_0.65fr] gap-5 items-end">
            <h2
              id="projects-heading"
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-lightText'
              }`}
            >
              Featured <span className="gradient-text">Projects</span>
            </h2>
            
          </div>
        </motion.header>

        <p className={`mb-3 flex items-center justify-end gap-2 text-xs ${
          isDarkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Scroll horizontally to explore
          <ArrowUpRight aria-hidden="true" size={14} className="rotate-45" />
        </p>

        <div
          aria-label="Featured projects"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:gap-5 lg:gap-6"
          tabIndex={0}
        >
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group flex min-h-[440px] w-[min(88vw,24rem)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)] ${
                  isDarkMode
                    ? 'border-white/[0.08] bg-[#0b1325] hover:border-primary/35 hover:shadow-2xl hover:shadow-primary/[0.08]'
                    : 'border-gray-200 bg-white hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/[0.08]'
                }`}
              >
                <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.accent}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        aria-hidden="true"
                        className={`absolute h-40 w-40 rounded-full border ${
                          isDarkMode ? 'border-primary/20' : 'border-primary/15'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`absolute h-28 w-28 rounded-full border ${
                          isDarkMode ? 'border-secondary/20' : 'border-secondary/15'
                        }`}
                      />
                      <div className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border shadow-xl ${
                        isDarkMode
                          ? 'border-primary/30 bg-[#151d35] text-violet-300'
                          : 'border-primary/20 bg-white text-primary'
                      }`}>
                        <Icon size={34} strokeWidth={1.6} />
                      </div>
                    </div>
                  )}

                  <div className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] backdrop-blur-md ${
                    isDarkMode
                      ? 'border-white/10 bg-[#080D1B]/75 text-gray-300'
                      : 'border-white/70 bg-white/80 text-gray-600'
                  }`}>
                    {project.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className={`mb-3 text-xl sm:text-2xl font-bold leading-tight ${
                    isDarkMode ? 'text-white' : 'text-lightText'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`mb-7 text-sm sm:text-base leading-6 sm:leading-7 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {(project.live || project.repo) && (
                    <div className="mt-auto flex items-center gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="group/view inline-flex flex-1 items-center justify-center gap-2 rounded-lg gradient-bg px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                        >
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover/view:translate-x-0.5 group-hover/view:-translate-y-0.5"
                          />
                          View
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                            isDarkMode
                              ? 'border-white/10 text-gray-200 hover:border-primary/40 hover:text-primary'
                              : 'border-gray-200 text-lightText hover:border-primary/30 hover:text-primary'
                          }`}
                        >
                          <Github size={16} />
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
