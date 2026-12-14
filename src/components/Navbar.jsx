import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const Navbar = ({ activeSection, isDarkMode, setIsDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (event, href) => {
    event.preventDefault();
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const mutedLink = isDarkMode
    ? 'text-gray-400 hover:text-white'
    : 'text-gray-600 hover:text-gray-950';

  const themeToggle = (
    <button
      type="button"
      onClick={() => setIsDarkMode(!isDarkMode)}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        isDarkMode
          ? 'border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/[0.08] hover:text-white'
          : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-950'
      }`}
    >
      {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl ${
        isDarkMode
          ? 'border-white/[0.07] bg-[#080D1B]/85'
          : 'border-gray-200/80 bg-white/85'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(event) => scrollToSection(event, '#home')}
          className="group inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-bg text-sm font-bold text-white shadow-lg shadow-primary/20 transition-transform group-hover:-rotate-3">
            SA
          </span>
          <span className={`text-base font-semibold tracking-tight ${isDarkMode ? 'text-white' : 'text-lightText'}`}>
            Silitu <span className="gradient-text">Agalu</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);

            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(event) => scrollToSection(event, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive ? 'text-primary' : mutedLink
                }`}
              >
                {item.name}
                <span
                  className={`absolute inset-x-0 -bottom-px h-0.5 rounded-full gradient-bg transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          {themeToggle}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {themeToggle}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isDarkMode
                ? 'border-white/10 text-gray-300 hover:bg-white/[0.06]'
                : 'border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className={`border-t px-4 pb-4 pt-2 md:hidden ${
            isDarkMode ? 'border-white/[0.07] bg-[#080D1B]' : 'border-gray-200 bg-white'
          }`}
        >
          <div className="mx-auto max-w-7xl space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(event) => scrollToSection(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? isDarkMode
                        ? 'bg-primary/10 text-violet-300'
                        : 'bg-primary/[0.07] text-primary'
                      : mutedLink
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
