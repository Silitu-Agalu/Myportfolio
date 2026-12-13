
import React from 'react';

const highlights = [
  {
    title: 'Career Goals',
    description:
      'My goal is to become a skilled Full-Stack Software Engineer, building scalable and reliable applications that solve real-world problems. I also aspire to explore AI and Machine Learning to create more innovative solutions.',
    icon: (
      <svg
        className="w-5 h-5 text-[#7C83FD]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Technical Focus',
    description:
      'Focused on modern full-stack web development using React, JavaScript, Tailwind CSS, Node.js, Express.js, and MongoDB, while strengthening my knowledge of software architecture and engineering best practices.',
    icon: (
      <svg
        className="w-5 h-5 text-[#7C83FD]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 9l-3 3 3 3m8-6l3 3-3 3"
        />
      </svg>
    ),
  },
  {
    title: 'Passion',
    description:
      'I enjoy transforming complex problems into simple, intuitive digital experiences. I love learning by building projects, exploring new technologies, collaborating with developers, and turning ideas into useful solutions.',
    icon: (
      <svg
        className="w-5 h-5 text-[#7C83FD]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#111727] text-white py-20 px-6 flex flex-col items-center justify-center"
    >
      <div className="max-w-6xl w-full">
        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#6C63FF] tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#6C63FF] mx-auto mt-3 rounded-full" />
          <p className="text-[#9CA3AF] mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-7 sm:leading-8">
            Get to know my journey, technical interests, and aspirations as
            a Software Engineering student and aspiring Full-Stack Developer.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1.18fr_0.82fr] gap-6 items-stretch">
          {/* Left Column: Who I Am */}
          <div className="bg-[#1C2333] border border-white/5 rounded-xl p-7 md:p-8 shadow-lg hover:border-[#6C63FF]/30 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#272F45] flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-[#7C83FD]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l6.16-3.422A12.083 12.083 0 0118 20.5a12.083 12.083 0 01-12 0 12.083 12.083 0 01-.16-9.922L12 14z"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Who I Am
              </h3>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-7 sm:leading-8 text-[#A7B0C0]">
              <p>
                I'm a 4th-year Software Engineering student at Bahir Dar
                University, Ethiopia, passionate about technology,
                software development, and solving real-world problems
                through innovative digital solutions.
              </p>

              <p>
                My journey into software development started with
                curiosity and a desire to understand how technology
                works. Starting with limited resources, I gradually
                built my knowledge through self-learning, hands-on
                practice, and developing personal and collaborative
                projects.
              </p>

              <p>
                Over time, I've developed practical experience with
                modern web technologies, including React, JavaScript,
                Tailwind CSS, Node.js, Express.js, and MongoDB.
                I've also gained experience collaborating with
                developers, managing Git branches, and contributing
                to real-world project workflows.
              </p>

              <p>
                I believe great software combines thoughtful design,
                clean code, and meaningful functionality. I'm always
                eager to learn, solve challenging problems, and
                grow as a software engineer.
              </p>
            </div>

            {/* Personal Details */}
            <div className="mt-7 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[#7C83FD] mb-1">
                  Education
                </p>
                <p className="text-sm sm:text-base text-white font-medium">
                  Software Engineering
                </p>
              </div>
              <div>
                <p className="text-sm text-[#7C83FD] mb-1">
                  University
                </p>
                <p className="text-sm sm:text-base text-white font-medium">
                  Bahir Dar University
                </p>
              </div>
            </div>

            <a
              href="/Silitu_Agalu_CV.pdf"
              download="Silitu_Agalu_CV.pdf"
              className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6C63FF]/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C63FF]"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l5-5m-5 5l-5-5M5 21h14" />
              </svg>
              Download CV
            </a>
          </div>

          {/* Right Column: Highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-[#1C2333] border border-white/5 rounded-xl p-6 shadow-lg flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#6C63FF]/40 hover:shadow-xl"
              >
                {/* Icon Badge */}
                <div className="w-11 h-11 rounded-xl bg-[#272F45] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                {/* Text Content */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-6 sm:leading-7 text-[#A7B0C0]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Additional Highlight */}
            <div className="bg-gradient-to-br from-[#27265A] to-[#1C2333] border border-[#6C63FF]/20 rounded-xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#6C63FF]/20 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#9B9EFF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-white">
                  Beyond the Code
                </h4>
              </div>
              <p className="text-sm sm:text-base leading-6 sm:leading-7 text-[#B8B8D8]">
                I believe growth comes from continuous learning,
                teamwork, and practical experience. Every project
                is an opportunity to improve my skills, exchange
                ideas, and build something meaningful.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
