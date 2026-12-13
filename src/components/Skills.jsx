import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layers3, Terminal, Wrench } from 'lucide-react';

const skillGroups = [
  {
    number: '01',
    title: 'Frontend Development',
    icon: Code2,
    skills: [
      { name: 'HTML5', mark: '5' },
      { name: 'CSS3', mark: '3' },
      { name: 'JavaScript', mark: 'JS' },
      { name: 'React.js', mark: 'R', featured: true },
      { name: 'Tailwind CSS', mark: 'TW' },
    ],
  },
  {
    number: '02',
    title: 'Backend Development',
    icon: Terminal,
    skills: [
      { name: 'Node.js', mark: 'N', featured: true },
      { name: 'Express.js', mark: 'EX' },
      { name: 'REST APIs', mark: 'API' },
    ],
  },
  {
    number: '03',
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MongoDB', mark: 'M' },
      { name: 'Mongoose', mark: 'MG' },
    ],
  },
  {
    number: '04',
    title: 'Programming Languages',
    icon: Layers3,
    skills: [
      { name: 'JavaScript', mark: 'JS' },
      { name: 'Java', mark: 'JV' },
      { name: 'C++', mark: 'C++' },
    ],
  },
  {
    number: '05',
    title: 'Development Tools',
    icon: Wrench,
    skills: [
      { name: 'Git', mark: 'G' },
      { name: 'GitHub', mark: 'GH' },
      { name: 'VS Code', mark: 'VS' },
      { name: 'npm', mark: 'npm' },
      { name: 'pnpm', mark: 'pnpm' },
    ],
  },
];

const SkillGroup = ({ group, index, isDarkMode }) => {
  const { number, title, icon: Icon, skills } = group;
  const isFeaturedGroup = index === 0;
  const panelClass = `relative h-full overflow-hidden rounded-2xl border p-5 sm:p-6 transition-colors duration-300 ${
    isDarkMode
      ? 'border-white/[0.08] bg-[#0b1325]/80 hover:border-primary/30'
      : 'border-gray-200 bg-white/80 hover:border-primary/30'
  }`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`${isFeaturedGroup ? 'md:col-span-2 lg:col-span-7' : ''} ${
        index === 1 ? 'lg:col-span-5' : ''
      } ${index === 2 || index === 3 ? 'lg:col-span-4' : ''} ${
        index === 4 ? 'md:col-span-2 lg:col-span-4' : ''
      }`}
    >
      <div className={panelClass}>
        {isFeaturedGroup && (
          <div
            aria-hidden="true"
            className={`absolute -right-14 -top-20 h-56 w-56 rounded-full blur-3xl ${
              isDarkMode ? 'bg-primary/[0.12]' : 'bg-primary/[0.08]'
            }`}
          />
        )}

        <div className="relative">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isDarkMode
                    ? 'bg-primary/15 text-violet-300'
                    : 'bg-primary/[0.08] text-primary'
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase mb-1">
                  {number} / Expertise
                </p>
                <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
                  {title}
                </h3>
              </div>
            </div>
            {isFeaturedGroup && (
              <span className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${
                isDarkMode ? 'bg-white/[0.05] text-gray-400' : 'bg-gray-100 text-gray-500'
              }`}>
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Core toolkit
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {skills.map(({ name, mark, featured }) => (
              <div
                key={`${title}-${name}`}
                className={`group inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 ${
                  featured
                    ? isDarkMode
                      ? 'border-primary/30 bg-primary/[0.12] text-white hover:border-primary/50'
                      : 'border-primary/25 bg-primary/[0.06] text-lightText hover:border-primary/45'
                    : isDarkMode
                      ? 'border-white/[0.07] bg-white/[0.025] text-gray-300 hover:border-white/15 hover:bg-white/[0.05]'
                      : 'border-gray-200 bg-gray-50/80 text-gray-700 hover:border-gray-300 hover:bg-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-7 min-w-7 items-center justify-center rounded-md px-1 text-[10px] font-bold tracking-tight ${
                    featured
                      ? 'bg-gradient-to-br from-primary to-secondary text-white'
                      : isDarkMode
                        ? 'bg-white/[0.07] text-gray-300'
                        : 'bg-white text-gray-500 shadow-sm'
                  }`}
                >
                  {mark}
                </span>
                <span className="text-sm font-medium whitespace-nowrap">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Skills = ({ id, isDarkMode }) => {
  return (
    <section
      id={id}
      aria-labelledby="skills-heading"
      className={`relative isolate overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 ${
        isDarkMode ? 'bg-darker' : 'bg-light'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-0 right-0 -z-10 h-72 w-72 max-w-[80vw] rounded-full blur-3xl pointer-events-none ${
          isDarkMode ? 'bg-primary/[0.09]' : 'bg-primary/[0.06]'
        }`}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-[1fr_0.65fr] gap-5 lg:gap-12 items-end mb-10 sm:mb-14"
        >
          <div>
            <p className="flex items-center gap-3 text-primary text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              <span className="h-px w-8 bg-primary/70" />
              My Technical Expertise
            </p>
            <h2
              id="skills-heading"
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-lightText'
              }`}
            >
              Technologies <span className="gradient-text">I Work With</span>
            </h2>
            <div className="w-16 h-1 gradient-bg mt-5 rounded-full" />
          </div>
          <p className={`max-w-lg lg:justify-self-end text-base leading-7 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            I enjoy combining thoughtful interfaces with dependable backends
            to build useful, modern web applications.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {skillGroups.map((group, index) => (
            <SkillGroup
              key={group.title}
              group={group}
              index={index}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
