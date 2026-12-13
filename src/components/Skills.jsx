import React from "react";

const expertise = [
  {
    title: "Frontend Development",
    span: "lg:col-span-7",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    span: "lg:col-span-5",
    technologies: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    span: "lg:col-span-4",
    technologies: ["MongoDB", "Mongoose"],
  },
  {
    title: "Programming Languages",
    span: "lg:col-span-4",
    technologies: ["JavaScript", "Java", "C++"],
  },
  {
    title: "Development Tools",
    span: "lg:col-span-4",
    technologies: ["Git", "GitHub", "VS Code"],
  },
];

function ExpertiseCard({ item }) {
  return (
    <div
      className={`group relative overflow-hidden
        rounded-3xl border border-indigo-500/30
        bg-gradient-to-br from-[#151536]/90
        via-[#0d102b] to-[#090d20]
        p-7 md:p-8
        transition-all duration-300
        hover:border-purple-500/70
        hover:-translate-y-1
        ${item.span}
      `}
    >
      {/* Subtle background glow */}
      <div className="absolute -right-20 -top-20 h-48 w-48
        rounded-full bg-purple-600/10 blur-3xl
        transition-all duration-500
        group-hover:bg-purple-600/20"
      />

      <div className="relative z-10">
        <h3 className="mb-5 text-xl font-semibold text-white md:text-2xl">
          {item.title}
        </h3>

        <div className="flex flex-wrap gap-3">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className={`rounded-full px-5 py-3
                text-sm font-medium
                transition-all duration-300
                ${
                  tech === "React.js" || tech === "Node.js"
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-900/30"
                    : "bg-white/[0.05] text-gray-200 hover:bg-purple-500/15 hover:text-white"
                }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechExpertise() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050817] px-5 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      {/* Background gradients */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">

          <div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Technologies{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                I Work With
              </span>
            </h2>

          </div>

         
        </div>
        {/* Expertise Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">

          {expertise.map((item) => (
            <ExpertiseCard key={item.title} item={item} />
          ))}

        </div>

      </div>
    </section>
  );
}