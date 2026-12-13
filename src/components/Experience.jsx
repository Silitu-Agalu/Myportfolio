import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Building,
  CheckCircle,
  Code2,
  GitBranch,
  RefreshCw,
  Users,
} from 'lucide-react';

const professionalExperiences = [
  {
    organization: 'Alyah Technology',
    role:'software Development Intern',
    status: 'Professional Internship',
    statusType: 'active',
    description:
      'Completed an internship at Alyah Technology, where I built a spare parts and inventory management system and gained practical experience in software development.',
    icon: Briefcase,
  },
];

const projectExperiences = [
  {
    organization: 'Project Development',
    role: 'Full-Stack & Frontend Projects',
    period: 'Academic and Collaborative Work',
    status: 'Ongoing Development',
    statusType: 'ongoing',
    description:
      'I develop responsive web applications through academic and collaborative projects, working across frontend interfaces, backend integration, database features, and practical software workflows.',
  },
];

const collaborationAreas = [
  {
    title: 'Team Collaboration',
    description: 'Working with frontend and backend developers to build maintainable applications.',
    icon: Users,
  },
  {
    title: 'Version Control',
    description: 'Using Git and GitHub for feature branches, commits, reviews, and pull requests.',
    icon: GitBranch,
  },
  {
    title: 'API Integration',
    description: 'Collaborating on API data exchange, authentication workflows, and application functionality.',
    icon: Code2,
  },
  {
    title: 'Problem Solving',
    description: 'Debugging issues, discussing solutions, and improving application quality with the team.',
    icon: RefreshCw,
  },
];

const ExperienceCard = ({ item, index, isDarkMode }) => {
  const Icon = item.icon || Building;
  const statusStyles =
    item.statusType === 'accepted'
      ? isDarkMode
        ? 'border-amber-400/20 bg-amber-400/10 text-amber-300'
        : 'border-amber-500/20 bg-amber-50 text-amber-700'
      : isDarkMode
        ? 'border-primary/20 bg-primary/10 text-violet-300'
        : 'border-primary/20 bg-primary/[0.06] text-primary';

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
        isDarkMode
          ? 'border-white/[0.08] bg-[#0b1325] hover:border-primary/35'
          : 'border-gray-200 bg-white hover:border-primary/30'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            isDarkMode ? 'bg-primary/10 text-violet-300' : 'bg-primary/[0.07] text-primary'
          }`}>
            <Icon size={20} strokeWidth={1.8} />
          </span>
          <div>
            <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              {item.period}
            </p>
            <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
              {item.organization}
            </h3>
          </div>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${statusStyles}`}>
          {item.status}
        </span>
      </div>

      <p className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-violet-300' : 'text-primary'}`}>
        {item.role}
      </p>
      <p className={`text-sm leading-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {item.description}
      </p>

      {item.responsibilities && (
        <ul className="mt-5 grid gap-2">
          {item.responsibilities.map((responsibility) => (
            <li key={responsibility} className={`flex items-start gap-2 text-sm leading-6 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              <CheckCircle size={15} className="mt-1 shrink-0 text-primary" />
              {responsibility}
            </li>
          ))}
        </ul>
      )}

      {item.technologies && (
        <div className="mt-5 flex flex-wrap gap-2">
          {item.technologies.map((technology) => (
            <span
              key={technology}
              className={`rounded-full border px-3 py-1 text-xs ${
                isDarkMode
                  ? 'border-white/[0.08] bg-white/[0.03] text-gray-300'
                  : 'border-gray-200 bg-gray-50 text-gray-600'
              }`}
            >
              {technology}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
};

const Experience = ({ id, isDarkMode }) => {
  return (
    <section
      id={id}
      aria-labelledby="experience-heading"
      className={`relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 ${
        isDarkMode ? 'bg-[#080D1B]' : 'bg-[#F7F8FC]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute -right-20 top-20 h-72 w-72 rounded-full blur-3xl ${
          isDarkMode ? 'bg-primary/[0.08]' : 'bg-primary/[0.05]'
        }`}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14"
        >
          <p className="flex items-center gap-3 text-primary text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="h-px w-8 bg-primary/70" />
            Growth & Work
          </p>
          <h2
            id="experience-heading"
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-lightText'
            }`}
          >
            Experience & <span className="gradient-text">Collaboration</span>
          </h2>
          <p className={`mt-4 max-w-3xl text-base leading-7 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Every experience is an opportunity to learn, collaborate, and transform ideas into meaningful software solutions.
          </p>
        </motion.header>

        <div className="grid gap-5 lg:grid-cols-2 items-stretch">
          <div className="flex h-full flex-col">
            <h3 className={`text-lg font-semibold mb-5 ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
              Internships
            </h3>
            <div className={`h-full rounded-2xl border p-4 sm:p-5 ${
              isDarkMode
                ? 'border-white/[0.08] bg-[#0b1325]/50'
                : 'border-gray-200 bg-white/50'
            }`}>
              {professionalExperiences.map((item, index) => (
                <ExperienceCard
                  key={item.organization}
                  item={item}
                  index={index}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>

          <div className="flex h-full flex-col">
            <h3 className={`text-lg font-semibold mb-5 ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
              Project Experience
            </h3>
            <div className={`h-full rounded-2xl border p-4 sm:p-5 ${
              isDarkMode
                ? 'border-white/[0.08] bg-[#0b1325]/50'
                : 'border-gray-200 bg-white/50'
            }`}>
              {projectExperiences.map((item, index) => (
                <ExperienceCard
                  key={item.organization}
                  item={{ ...item, icon: Building }}
                  index={index}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <h3 className={`text-2xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
            Collaboration & Teamwork
          </h3>
          <p className={`max-w-3xl text-base leading-7 mb-8 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Great software is rarely built alone. I enjoy working with other developers,
            sharing ideas, solving problems together, and learning through collaboration.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {collaborationAreas.map(({ title, description, icon: Icon }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-xl border p-5 ${
                  isDarkMode
                    ? 'border-white/[0.08] bg-[#0b1325]'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <Icon size={20} className="mb-4 text-primary" strokeWidth={1.8} />
                <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
                  {title}
                </h4>
                <p className={`text-sm leading-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
