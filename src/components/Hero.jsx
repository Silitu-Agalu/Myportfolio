import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';

const Hero = ({ id, isDarkMode }) => {
  const scrollToNext = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id={id}
      className={`relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden pt-24 pb-20 px-4 sm:px-6 lg:px-8 ${
        isDarkMode
          ? 'bg-gradient-to-b from-darker via-darker to-dark'
          : 'bg-gradient-to-b from-light via-light to-gray-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-36 -right-28 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-12 left-[-8rem] w-72 h-72 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-[minmax(0,1.18fr)_minmax(280px,.82fr)] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border mb-6 text-sm font-medium ${
                isDarkMode
                  ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                  : 'border-emerald-600/20 bg-emerald-50 text-emerald-700'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Available for internships
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className={`mb-3 text-base sm:text-lg font-medium ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 gradient-text"
            >
              Silitu Agalu
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className={`text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug mb-4 ${
                isDarkMode ? 'text-white' : 'text-lightText'
              }`}
            >
              Full-Stack Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-primary text-base sm:text-lg font-medium leading-relaxed mb-5"
            >
              Software Engineering Student at Bahir Dar University
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className={`text-base sm:text-lg leading-7 sm:leading-8 max-w-2xl mx-auto md:mx-0 mb-8 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              I build practical, user-focused web applications from interface to database,
              with hands-on experience in React, JavaScript, Node.js, Express, and MongoDB.
              I enjoy turning real-world problems into reliable, accessible digital solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center md:justify-start items-stretch sm:items-center"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center justify-center gap-2 gradient-bg px-6 py-3 rounded-lg text-white font-semibold shadow-lg shadow-primary/25 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore My Projects
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 border border-primary px-6 py-3 rounded-lg text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Mail size={18} />
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36, scale: 0.96 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <div className="relative transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.02]">
                <div className="absolute -inset-3 rounded-full border border-primary/20" />
                <div className="absolute -inset-7 rounded-full border border-primary/5" />
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-primary/70 p-1.5 shadow-2xl shadow-primary/20 bg-darker/40">
                  <img
                    src="/image.png"
                    alt="Silitu Agalu"
                    className="w-full h-full rounded-full object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute -bottom-14 left-1/2 -translate-x-1/2"
        >
          <button
            type="button"
            aria-label="Scroll to About section"
            onClick={scrollToNext}
            className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} hover:text-primary transition-colors duration-300 animate-bounce`}
          >
            <ChevronDown size={32} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
