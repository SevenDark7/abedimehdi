import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "../utils/cn";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  type: "fulltime" | "freelance" | "parttime" | "internship";
  description: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Freelance Full-Stack Developer",
    company: "A-Tech",
    location: "Isfahan",
    period: "2026 (1405)",
    type: "freelance",
    description: [
      "Designed and developed a custom CRM system for managing repair service operations using Laravel and Filament.",
      "Built customer management and device tracking modules to organize service records and customer history.",
      "Implemented repair workflow management, including service stages, repair status tracking, and process automation.",
      "Developed administrative dashboards and data management interfaces with Filament components.",
      "Integrated notification features to improve communication and keep users informed about repair progress.",
      "Analyzed business requirements and transformed real-world repair processes into an efficient digital solution.",
    ],
    tech: ["Laravel", "Filament", "MySQL", "CRM"],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Shahrivari Hyper",
    location: "Isfahan",
    period: "2026 (1405)",
    type: "freelance",
    description: [
      "Designed and developed a custom CRM and management system for a hypermarket business using Laravel and Filament.",
      "Implemented customer management modules including customer profiles, records, and business interactions.",
      "Developed product and inventory management features for organizing items, categories, and related data.",
      "Built invoice and transaction management workflows to handle sales records and financial operations.",
      "Implemented account management features including customer balances, credit-based transactions, and bookkeeping processes.",
      "Designed dynamic administrative interfaces using Filament components, forms, tables, and custom workflows.",
    ],
    tech: ["Laravel", "Filament", "MySQL", "CRM", "Inventory"],
  },
  {
    title: "Full-Stack Developer",
    company: "Pars Pendar Nahad",
    location: "Isfahan",
    period: "Jan 2025 – Jan 2026 (1403-1404)",
    type: "fulltime",
    description: [
      "Designed and developed a full-stack internal employee task management platform from scratch using Laravel and Inertia.js.",
      "Implemented task management workflows, employee activities tracking, and performance evaluation mechanisms.",
      "Developed a role and permission management system to control access levels across the platform.",
      "Built business logic for task processing, scoring system, reward management, and employee incentive workflows.",
      "Implemented financial logic related to payments, rewards, and internal transactions.",
      "Collaborated on system architecture, database design, and converting business requirements into technical solutions.",
    ],
    tech: ["Laravel", "Inertia.js", "Vue.js", "MySQL", "RBAC"],
  },
  {
    title: "Full-Stack Developer (Part-time)",
    company: "Shakhes & Irisa (Mobarakeh Steel Group)",
    location: "Isfahan",
    period: "May 2025 – Nov 2025 (1404)",
    type: "parttime",
    description: [
      "Developed and maintained multiple enterprise employee portal systems using Laravel and Vue.js.",
      "Implemented new features and enhanced existing modules based on business requirements and user feedback.",
      "Maintained and supported production applications by resolving bugs, improving stability, and ensuring system reliability.",
      "Improved application security by identifying vulnerabilities and implementing secure development practices.",
      "Optimized application performance through code refactoring, database optimization, and backend enhancements.",
      "Maintained Linux-based application servers, managed deployments, and ensured high system availability.",
      "Integrated enterprise applications with Asterisk and Issabel call center systems using PHP AGI.",
    ],
    tech: ["Laravel", "Vue.js", "Linux", "Asterisk", "PHP AGI", "MySQL"],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Ahan Info",
    location: "Isfahan",
    period: "May 2023 – Dec 2024 (1402-1403)",
    type: "fulltime",
    description: [
      "Designed and developed a comprehensive CRM and business management system from initial requirement analysis to final implementation using Laravel and Filament.",
      "Developed customer relationship management modules including retail, wholesale, customer interactions, and service management.",
      "Implemented sales and purchase workflows including inquiries, quotations, final invoices, and approval-based transaction processes.",
      "Built inventory management features including warehouses, stock tracking, and product lifecycle management.",
      "Developed a dynamic product form builder allowing flexible product creation with customizable attributes.",
      "Implemented role-based access control and permission management for different organizational users.",
      "Created marketing and communication features including campaigns, notifications, and SMS marketing workflows.",
      "Designed and implemented APIs for integration with external platforms and websites.",
    ],
    tech: ["Laravel", "Filament", "Vue.js", "MySQL", "API", "CRM"],
  },
  {
    title: "Full-Stack Developer",
    company: "Shahrad Pakhsh Dena",
    location: "Isfahan",
    period: "Jul – Sep 2023 (1402)",
    type: "freelance",
    description: [
      "Designed and developed a custom CRM system for a wholesale food distribution company.",
      "Analyzed business requirements, existing data structures, and operational workflows to design an efficient management solution.",
      "Developed backend architecture using Laravel and implemented customer, sales, and business management modules.",
      "Built frontend interfaces using Vue.js and Vuetify to create responsive and user-friendly dashboards.",
      "Implemented customer management, sales tracking, notification workflows, and SMS communication features.",
      "Managed the complete development lifecycle, from initial analysis and system design to deployment and server configuration.",
    ],
    tech: ["Laravel", "Vue.js", "Vuetify", "MySQL", "CRM"],
  },
  {
    title: "Backend Developer",
    company: "Arad Holding",
    location: "Isfahan",
    period: "Jul – Dec 2022 (1401)",
    type: "fulltime",
    description: [
      "Developed and maintained the backend architecture of a large-scale job marketplace platform.",
      "Designed and implemented API-based backend services using Laravel.",
      "Built secure and scalable RESTful APIs for frontend application integration.",
      "Collaborated closely with the frontend development team to deliver consistent and reliable features.",
      "Implemented unit testing practices to improve code quality, reliability, and maintainability.",
      "Prepared technical documentation for APIs and backend functionalities.",
    ],
    tech: ["Laravel", "REST API", "PHPUnit", "MySQL"],
  },
  {
    title: "Backend Developer",
    company: "Nezhoda Creative Agency",
    location: "Isfahan",
    period: "Jul – Dec 2022 (1401)",
    type: "fulltime",
    description: [
      "Developed backend solutions for various client-based web applications.",
      "Designed and implemented server-side logic and database-driven features using Laravel.",
      "Developed custom web platforms based on client requirements and business workflows.",
      "Worked on a corporate website project for an electricity network and power connections company.",
      "Developed a dedicated platform for managing personnel exchange processes between organizations.",
      "Collaborated with design and frontend teams to deliver functional and maintainable web solutions.",
    ],
    tech: ["Laravel", "MySQL", "PHP"],
  },
  {
    title: "Full-Stack Developer",
    company: "Sorkh",
    location: "Isfahan",
    period: "Jul – Dec 2021 (1400)",
    type: "fulltime",
    description: [
      "Developed and maintained a CRM system using Laravel and Vue.js with a mixed application architecture.",
      "Implemented core CRM modules including customer management, user management, sales workflows, and business operations.",
      "Developed reporting and analytics features for monitoring business performance and employee activities.",
      "Built sales management modules and implemented data-driven workflows.",
      "Developed financial-related features and business dashboards.",
      "Collaborated on frontend and backend development to deliver integrated and scalable solutions.",
    ],
    tech: ["Laravel", "Vue.js", "MySQL", "CRM"],
  },
];

const typeColors = {
  fulltime: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  freelance: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  parttime: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  internship: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

const typeLabels = {
  fulltime: "Full-Time",
  freelance: "Freelance",
  parttime: "Part-Time",
  internship: "Internship",
};

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="experience" className="relative bg-slate-950 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-indigo-400 font-semibold text-sm tracking-wider uppercase">
            Employment History
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Professional{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            7+ years of delivering robust solutions across diverse industries
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-16 relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/30 via-slate-700/50 to-transparent md:-translate-x-px" />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, idx) => {
              const isExpanded = expanded === idx;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={cn(
                    "relative flex flex-col md:flex-row gap-6 md:gap-10",
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Dot on timeline */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-3 h-3 -translate-x-1/2 rounded-full bg-indigo-500 border-2 border-slate-950 shadow-lg shadow-indigo-500/30 z-10" />

                  {/* Date (mobile) */}
                  <div className="md:hidden pl-10">
                    <span className="text-indigo-400 text-sm font-medium">{exp.period}</span>
                  </div>

                  {/* Card */}
                  <div
                    className={cn(
                      "relative md:w-1/2 pl-10 md:pl-0",
                      isEven ? "md:pr-8" : "md:pl-8"
                    )}
                  >
                    <div
                      onClick={() => setExpanded(isExpanded ? null : idx)}
                      className="group p-5 sm:p-6 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-indigo-500/20 hover:bg-slate-800/60 transition-all cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-md text-xs font-semibold border",
                                typeColors[exp.type]
                              )}
                            >
                              {typeLabels[exp.type]}
                            </span>
                            <span className="hidden md:inline text-slate-500 text-sm">
                              {exp.period}
                            </span>
                          </div>
                          <h3 className="text-white font-bold text-lg mt-1">{exp.title}</h3>
                          <div className="flex items-center gap-1.5 mt-1.5 text-slate-400">
                            <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="text-sm">{exp.company}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-sm">{exp.location}</span>
                          </div>
                        </div>
                        <button className="flex-shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </button>
                      </div>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-slate-700/60 text-slate-300 text-xs font-medium border border-slate-600/30"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Expandable details */}
                      <div
                        className={cn(
                          "transition-all duration-300 overflow-hidden",
                          isExpanded ? "mt-5 max-h-[800px] opacity-100" : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="border-t border-slate-700/50 pt-4 space-y-2">
                          {exp.description.map((desc, i) => (
                            <div key={i} className="flex gap-2.5 text-sm text-slate-400">
                              <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{desc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Date (desktop) */}
                  <div
                    className={cn(
                      "hidden md:flex md:w-1/2 items-start pt-6",
                      isEven ? "md:pl-8" : "md:pr-8 md:justify-end"
                    )}
                  >
                    <span className="text-indigo-400 text-sm font-medium">{exp.period}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
