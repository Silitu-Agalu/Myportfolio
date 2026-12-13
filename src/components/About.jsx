import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Download,
  GraduationCap,
  RefreshCw,
  Target,
  Users,
  Wrench,
} from 'lucide-react';

const About = ({ id, isDarkMode }) => {
  const technologies = [
    { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'], icon: Code2 },
    { category: 'Backend', items: ['Node.js', 'Express.js'], icon: Wrench },
    { category: 'Database', items: ['MongoDB', 'Mongoose'], icon: Database },
    { category: 'Tools', items: ['Git', 'GitHub', 'VS Code'], icon: Code2 },
  ];

  const strengths = [
    { label: 'Problem-solving', icon: Brain },
    { label: 'Teamwork', icon: Users },
    { label: 'Adaptability', icon: RefreshCw },
    { label: 'Continuous learning', icon: Code2 },
  ];

  const headingClass = isDarkMode ? 'text-white' : 'text-lightText';
  const bodyClass = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const mutedClass = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const dividerClass = isDarkMode ? 'border-white/10' : 'border-gray-200';

  return (
    <section
      id={id}
      aria-labelledby="about-heading"
      className={`relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 ${
        isDarkMode ? 'bg-[#080D1B]' : 'bg-[#F7F8FC]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-0 right-0 -z-10 h-72 w-72 max-w-[80vw] rounded-full blur-3xl pointer-events-none ${
          isDarkMode ? 'bg-primary/[0.12]' : 'bg-primary/[0.08]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute bottom-0 left-0 -z-10 h-64 w-64 max-w-[80vw] rounded-full blur-3xl pointer-events-none ${
          isDarkMode ? 'bg-secondary/[0.07]' : 'bg-secondary/[0.05]'
        }`}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16"
        >
          <p className="flex items-center gap-3 text-primary text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="h-px w-8 bg-primary/70" />
            Get to know me
          </p>
          <div className="grid lg:grid-cols-[1fr_0.7fr] gap-5 lg:gap-12 items-end">
            <div>
              <h2
                id="about-heading"
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight ${headingClass}`}
              >
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="w-20 h-1 gradient-bg mt-5 rounded-full" />
            </div>
            <p className={`max-w-lg lg:justify-self-end text-base sm:text-lg leading-7 ${bodyClass}`}>
              A software engineering student drawn to thoughtful products,
              practical problem-solving, and the craft of building for the web.
            </p>
          </div>
        </motion.header>

        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className={`absolute -left-4 top-1 bottom-1 w-px ${
                isDarkMode
                  ? 'bg-gradient-to-b from-primary/80 via-primary/15 to-transparent'
                  : 'bg-gradient-to-b from-primary/60 via-primary/10 to-transparent'
              }`}
            />
            <div className="pl-5 sm:pl-8">
              <div
                className={`inline-flex flex-wrap items-center gap-2 rounded-full border px-3 py-1.5 mb-6 text-xs sm:text-sm ${
                  isDarkMode
                    ? 'border-white/10 bg-white/[0.03] text-gray-300'
                    : 'border-gray-200 bg-white/70 text-gray-600'
                }`}
              >
                <GraduationCap size={15} className="text-primary" />
                <span>4th-year Software Engineering student</span>
                <span className={`hidden sm:inline ${mutedClass}`}>·</span>
                <span className="text-primary">Bahir Dar University</span>
              </div>
              <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase mb-2">
                My story
              </p>
              <h3 className={`text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-5 ${headingClass}`}>
                Silitu <span className="gradient-text">Agalu</span>
              </h3>
              <p className={`text-sm sm:text-base font-medium mb-5 ${mutedClass}`}>
                Software Engineering · Full-Stack Web Development
              </p>
              <p className={`${bodyClass} text-base sm:text-lg leading-8 mb-4`}>
                My journey has grown from learning programming fundamentals to
                building practical web applications. I enjoy seeing an idea
                take shape from the user interface through to the data behind it.
              </p>
              <p className={`${bodyClass} text-base sm:text-lg leading-8 mb-8`}>
                I’m drawn to full-stack development and solving real problems
                with software that is reliable, responsive, and easy to use.
                I’m ready to learn from an experienced team and contribute
                through an internship.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="/Silitu_Agalu_CV.pdf"
                  download="Silitu_Agalu_CV.pdf"
                  className={`group inline-flex w-fit items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isDarkMode
                      ? 'border-primary/35 bg-primary/[0.08] text-gray-100 hover:border-primary/60 hover:bg-primary/[0.14]'
                      : 'border-primary/30 bg-primary/[0.05] text-lightText hover:border-primary/50 hover:bg-primary/[0.1]'
                  }`}
                >
                  <Download size={16} className="text-primary transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download My CV
                </a>
                <span className={`text-sm ${mutedClass}`}>
                  Open to internship opportunities
                </span>
              </div>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            aria-label="Professional highlights"
            className={`lg:mt-2 lg:border-l lg:pl-9 ${
              isDarkMode ? 'lg:border-white/10' : 'lg:border-gray-200'
            }`}
          >
            <div className={`flex items-center justify-between border-b pb-4 mb-1 ${dividerClass}`}>
              <h3 className={`text-sm font-semibold tracking-wide ${headingClass}`}>
                Professional Highlights
              </h3>
              <span className={`text-xs tracking-[0.14em] ${mutedClass}`}>01 — 03</span>
            </div>

            <div className={`py-6 border-b ${dividerClass}`}>
              <div className="flex gap-4">
                <Target size={19} strokeWidth={1.7} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <h4 className={`font-semibold mb-2 ${headingClass}`}>Career direction</h4>
                  <p className={`text-sm leading-6 ${bodyClass}`}>
                    Become a skilled Full-Stack Software Engineer and contribute
                    to meaningful software projects while gaining practical
                    industry experience.
                  </p>
                </div>
              </div>
            </div>

            <div className={`py-6 border-b ${dividerClass}`}>
              <div className="flex gap-4">
                <Code2 size={19} strokeWidth={1.7} className="mt-0.5 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <h4 className={`font-semibold mb-3 ${headingClass}`}>Technical focus</h4>
                  <div className="space-y-2.5">
                    {technologies.map(({ category, items, icon: Icon }) => (
                      <div key={category} className="flex flex-wrap gap-x-3 gap-y-1">
                        <span className={`inline-flex items-center gap-1.5 w-[6.25rem] text-xs font-medium ${mutedClass}`}>
                          <Icon size={13} className="text-primary/80" />
                          {category}
                        </span>
                        <span className={`flex-1 text-sm leading-5 ${bodyClass}`}>
                          {items.join(' · ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="flex gap-4">
                <Users size={19} strokeWidth={1.7} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <h4 className={`font-semibold mb-3 ${headingClass}`}>What I bring</h4>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2">
                    {strengths.map(({ label, icon: Icon }) => (
                      <li key={label} className={`inline-flex items-center gap-1.5 text-sm ${bodyClass}`}>
                        <Icon size={14} className="text-primary/80" />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default About;
