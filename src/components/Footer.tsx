import { Code2, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-base text-white">
              Mehdi<span className="text-indigo-400">.</span>Abedi
            </span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-slate-400 hover:text-white transition-colors">
              About
            </a>
            <a href="#experience" className="text-sm text-slate-400 hover:text-white transition-colors">
              Experience
            </a>
            <a href="#skills" className="text-sm text-slate-400 hover:text-white transition-colors">
              Skills
            </a>
            <a href="#contact" className="text-sm text-slate-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-slate-500 flex items-center gap-1.5">
            &copy; {currentYear} Mehdi Abedi. Crafted with
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/40 text-center">
          <p className="text-xs text-slate-600">
            Full-Stack Developer &bull; Laravel & Vue.js Specialist &bull; Shiraz, Iran
          </p>
        </div>
      </div>
    </footer>
  );
}
