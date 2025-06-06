"use client";

import Image from "next/image";
import { Github, Globe, Linkedin } from "lucide-react";

const projects = [
  {
    title: "My Portfolio Website",
    description:
      "A sleek personal portfolio built with Next.js and Tailwind CSS.",
    image: "/images/portfolio.png",
    url: "https://yourportfolio.com",
  },
  {
    title: "Open Source Contribution",
    description: "Contributed to a public GitHub repo on data visualization.",
    image: "/images/github-project.png",
    url: "https://github.com/your-profile",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen p-6 md:p-12 bg-gradient-to-br from-gray-900 via-indigo-900 to-black text-white">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Intro Section */}
        <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-[inset_3px_3px_8px_rgba(255,255,255,0.05),5px_5px_16px_rgba(0,0,0,0.25)]">
          <h1 className="text-3xl font-bold mb-2">
            👋 Hello, I’m Oat Thanathip
          </h1>
          <p className="text-white/80 mb-4">
            Fullstack Developer | UX Enthusiast | Problem Solver
          </p>
          <div className="flex gap-4 mt-4">
            <a
              href="https://github.com/your-profile"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="hover:text-indigo-400 transition" />
            </a>
            <a
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="hover:text-indigo-400 transition" />
            </a>
            <a
              href="https://yourportfolio.com"
              target="_blank"
              rel="noreferrer"
            >
              <Globe className="hover:text-indigo-400 transition" />
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 text-white">
            ✨ Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-[inset_2px_2px_5px_rgba(255,255,255,0.05),4px_4px_10px_rgba(0,0,0,0.2)] hover:bg-white/20 transition"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="text-sm text-white/70 mt-1">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
