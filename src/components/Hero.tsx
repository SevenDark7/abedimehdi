import { ArrowDown, MapPin, Calendar, Phone, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-500/15 rounded-full blur-[100px] animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              Available for Freelance Projects
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight tracking-tight">
              <span className="block">Hi, I'm</span>
              <span className="block mt-2 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                Mehdi Abedi
              </span>
            </h1>

            <p className="mt-5 text-xl sm:text-2xl text-slate-400 font-medium">
              Full-Stack Developer
            </p>
            <p className="mt-1 text-base text-indigo-400/80 font-semibold tracking-wide">
              Laravel & Vue.js Specialist
            </p>

            <p className="mt-6 text-slate-400 max-w-xl text-base leading-relaxed">
              Building modern, scalable, and business-oriented web solutions with{" "}
              <span className="text-white font-medium">7+ years</span> of hands-on experience
              in full-stack development. Specializing in crafting CRM systems, administrative
              dashboards, and custom management platforms.
            </p>

            {/* Info badges */}
            <div className="flex flex-wrap gap-3 mt-7 justify-center lg:justify-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 text-slate-300 text-sm border border-slate-700/50">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                Shiraz, Iran
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 text-slate-300 text-sm border border-slate-700/50">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                Born 1380
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 text-slate-300 text-sm border border-slate-700/50">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                09335136797
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 text-slate-300 text-sm border border-slate-700/50">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                abedimehdi.dev@gmail.com
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-base hover:from-indigo-600 hover:to-violet-700 transition-all shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                Let's Work Together
              </a>
              <a
                href="#experience"
                className="px-7 py-3.5 rounded-xl bg-slate-800/80 text-white font-semibold text-base border border-slate-700/50 hover:bg-slate-700/80 hover:border-slate-600/50 transition-all hover:-translate-y-0.5"
              >
                View Experience
              </a>
            </div>
          </div>

          {/* Right - Avatar/Visual */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-3xl blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 flex items-center justify-center overflow-hidden shadow-2xl">
                <div className="text-center p-8">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                    <span className="text-4xl sm:text-5xl font-black text-white">MA</span>
                  </div>
                  <div className="mt-5 space-y-1">
                    <p className="text-white font-bold text-lg">7+ Years</p>
                    <p className="text-slate-400 text-sm">Development Experience</p>
                  </div>
                  <div className="flex gap-1.5 mt-4 justify-center">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-400 text-xs font-semibold border border-indigo-500/30">Laravel</span>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">Vue.js</span>
                    <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-semibold border border-amber-500/30">Filament</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
