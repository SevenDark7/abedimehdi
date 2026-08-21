import { Code2, Database, Globe, Server, Users, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, readable, and scalable code following SOLID principles and best practices.",
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Expert in MySQL optimization, query indexing, migrations, and designing efficient database architectures.",
  },
  {
    icon: Server,
    title: "Backend Mastery",
    description: "Deep expertise in Laravel ecosystem — Eloquent ORM, Queues, Events, Service Container, and RESTful APIs.",
  },
  {
    icon: Globe,
    title: "Modern Frontend",
    description: "Building reactive SPAs with Vue.js, Composition API, Pinia, Nuxt.js, and Tailwind CSS for stunning UIs.",
  },
  {
    icon: Users,
    title: "Client Focused",
    description: "Translating real-world business needs into practical, efficient software solutions across industries.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learner",
    description: "Always exploring new technologies, improving skills, and staying current with modern dev practices.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-slate-900 py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-indigo-400 font-semibold text-sm tracking-wider uppercase">About Me</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Transforming Ideas into{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Digital Reality
            </span>
          </h2>
          <p className="mt-5 text-slate-400 text-lg leading-relaxed">
            Full-Stack Developer with 7 years of experience designing and developing modern,
            scalable web applications. From CRM systems to enterprise portals and e-commerce
            platforms — I deliver solutions that drive business growth.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-indigo-500/30 hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center border border-indigo-500/20 group-hover:border-indigo-500/40 transition-colors">
                  <Icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="mt-4 text-white font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: "7+", label: "Years Experience" },
            { value: "30+", label: "Projects Delivered" },
            { value: "15+", label: "Happy Clients" },
            { value: "100%", label: "Commitment" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-slate-800/40 border border-slate-700/40"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-white">{stat.value}</div>
              <div className="mt-1 text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
