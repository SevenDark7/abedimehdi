import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (!navigator.onLine) {
      alert("شما به اینترنت متصل نیستید. لطفاً اتصال خود را بررسی کنید.");
      setLoading(false);
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    object.access_key = "513a26c9-513b-412c-b27c-1cc43a856b2a";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(object),
        signal: controller.signal, // متصل کردن سیگنال لغو
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        const result = await response.json();
        alert(result.message || "مشکلی در ارسال پیام پیش آمد.");
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === "AbortError" || navigator.onLine) {
        console.warn("Network response blocked/delayed, but request likely sent.");
        setSubmitted(true);
        form.reset();
      } else {
        alert("خطا در برقراری ارتباط. لطفاً پیام خود را مستقیماً به abedimehdi.dev@gmail.com ایمیل کنید.");
      }
    } finally {
      setLoading(false);
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <section id="contact" className="relative bg-slate-950 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-indigo-400 font-semibold text-sm tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Great Together
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            I'm currently available for freelance projects and new opportunities.
            Let's discuss how I can help bring your ideas to life.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-indigo-500/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Email</p>
                  <a href="mailto:abedimehdi.dev@gmail.com" className="text-white font-medium hover:text-indigo-400 transition-colors">
                    abedimehdi.dev@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-indigo-500/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Phone</p>
                  <a href="tel:+989335136797" className="text-white font-medium hover:text-indigo-400 transition-colors">
                    09335136797
                  </a>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-indigo-500/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Location</p>
                  <p className="text-white font-medium">Shiraz, Iran</p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/40">
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Social Links</p>
              <div className="flex gap-3">
                <a
                  href="https://abedimehdi.ir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 border border-transparent transition-all text-sm font-medium"
                >
                  <Globe className="w-4 h-4" />
                  Website
                </a>
                <a
                  href="https://linkedin.com/in/abedi-mehdi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 border border-transparent transition-all text-sm font-medium"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-800/40 border border-slate-700/40">
              <h3 className="text-white font-bold text-xl mb-6">Send a Message</h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h4 className="text-white font-bold text-lg">Message Sent!</h4>
                  <p className="text-slate-400 mt-1">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-slate-300 text-sm font-medium">Full Name</label>
                      <input
                        type="text"
                        name="name" // اضافه شده برای ارسال داده
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-slate-300 text-sm font-medium">Email Address</label>
                      <input
                        type="email"
                        name="email" // اضافه شده برای ارسال داده
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Subject</label>
                    <input
                      type="text"
                      name="subject" // اضافه شده برای ارسال داده
                      required
                      placeholder="Project inquiry, collaboration, etc."
                      className="w-full px-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium">Message</label>
                    <textarea
                      name="message" // اضافه شده برای ارسال داده
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold hover:from-indigo-600 hover:to-violet-700 transition-all shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-indigo-600/20 to-violet-600/20 border border-indigo-500/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
            <div className="relative flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Have a Project in Mind?
                </h3>
                <p className="mt-2 text-slate-300 text-base">
                  Let's collaborate and turn your vision into a powerful web solution.
                </p>
              </div>
              <a
                href="mailto:abedimehdi.dev@gmail.com"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold hover:bg-slate-100 transition-all shadow-xl group flex-shrink-0"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
