import { useState } from "react";
import { cn } from "../utils/cn";

interface Skill {
  name: string;
  items: string[];
}

const skillCategories: Skill[] = [
  {
    name: "Laravel & PHP",
    items: [
      "Laravel", "PHP", "MVC", "Eloquent ORM", "QueryBuilder", "REST API",
      "Authentication", "Sanctum", "Middleware", "Policies", "Gates", "RBAC",
      "Migrations", "Seeders", "Factories", "Validation", "Requests",
      "Events", "Listeners", "Notifications", "Jobs", "Scheduling",
      "Service Container", "ServiceProvider", "Facades", "Dependency Injection",
      "Queues", "Caching", "Optimization", "Testing", "Debugging",
    ],
  },
  {
    name: "Filament Admin Panel",
    items: [
      "Resources", "Forms", "Tables", "Repeater", "Actions", "Filters",
      "RelationManager", "Widgets", "Custom Fields", "CRUD", "Components",
      "Plugins", "Extensions", "Admin Panel Architecture",
    ],
  },
  {
    name: "Vue.js & Frontend",
    items: [
      "Vue.js", "Composition API", "Options API", "Vue Router", "Pinia",
      "Vuex", "State Management", "Props", "Emits", "Lifecycle", "Computed",
      "Reactive", "SPA", "Directives", "Watchers", "Refs", "API Integration",
      "Axios", "Vuetify", "Nuxt.js", "SSR", "Inertia.js", "Livewire",
      "Tailwind CSS", "Bootstrap", "JavaScript", "HTML", "CSS",
    ],
  },
  {
    name: "DevOps & Infrastructure",
    items: [
      "Linux", "Ubuntu", "CLI", "Terminal", "Server Management", "SSH",
      "VPS", "Nginx", "Apache", "Docker", "Production Environment",
      "Config", "Deployment", "Git", "GitHub", "GitLab", "Merge",
      "Branching", "Versioning", "Webhooks",
    ],
  },
  {
    name: "Database & Architecture",
    items: [
      "MySQL", "Database Design", "Query Optimization", "Indexing",
      "phpMyAdmin", "OOP", "SOLID", "Clean Code", "Design Patterns",
      "Scrum", "API Architecture", "Third-Party API Integration",
    ],
  },
  {
    name: "Tools & Workflow",
    items: [
      "Postman", "Vite", "Laravel Mix", "Webpack", "SMS API",
      "Docker", "Performance Optimization", "Reusability",
      "Requirement Analysis", "Technical Documentation",
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative bg-slate-900 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-indigo-400 font-semibold text-sm tracking-wider uppercase">
            Technical Skills
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Technologies &{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            A comprehensive toolkit built over 7 years of hands-on development
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat, idx) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(idx)}
              className={cn(
                "px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                activeCategory === idx
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-700/60 border border-slate-700/40"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {skillCategories[activeCategory].items.map((skill) => (
              <span
                key={skill}
                className="group px-4 py-2.5 rounded-xl bg-slate-800/50 text-slate-300 border border-slate-700/40 hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-300 transition-all duration-200 text-sm font-medium cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Level Bars */}
        <div className="mt-20 max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
          {[
            { name: "Laravel", level: 95 },
            { name: "PHP", level: 93 },
            { name: "Vue.js", level: 88 },
            { name: "Filament", level: 90 },
            { name: "MySQL", level: 87 },
            { name: "JavaScript", level: 85 },
            { name: "Linux / DevOps", level: 75 },
            { name: "Nuxt.js", level: 70 },
          ].map((skill) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300 font-medium">{skill.name}</span>
                <span className="text-indigo-400 font-semibold">{skill.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-700/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-center text-white font-bold text-xl mb-8">Soft Skills</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Problem Solving & Analytical Thinking",
              "Requirement Analysis & Business Process Understanding",
              "Ownership & Responsibility",
              "Team Collaboration",
              "Technical Decision Making",
              "Self-Learning & Continuous Improvement",
              "Time Management",
              "Adaptability",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-slate-800/40 text-slate-300 text-sm border border-slate-700/30"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
