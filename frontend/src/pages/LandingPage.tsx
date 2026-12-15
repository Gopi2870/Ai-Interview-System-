import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Bot, 
  FileText, 
  Mic, 
  Award, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight,
  Terminal,
  CheckCircle2,
  HelpCircle,
  Code
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedText } from "../components/AnimatedText";

export const LandingPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      title: "ATS Resume Parsing",
      desc: "Instantly parse PDFs/DOCX files. Detect compatibility rates and discover missing keywords that recruiter bots check.",
      icon: FileText,
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Interactive Voice Interviewing",
      desc: "Practice with speech prompts. Conduct real-time voice interviews with text-to-speech reading and audio transcripts.",
      icon: Mic,
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Live Monaco Code Board",
      desc: "Tackle algorithmic programming questions in real-time. Code, execute tests, and analyze performance complexities.",
      icon: Code,
      color: "from-indigo-500 to-pink-500"
    },
    {
      title: "AI Response Evaluation",
      desc: "Receive breakdown grades for technical accuracy, communication clarity, problem-solving depth, and confidence.",
      icon: Bot,
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Historical Progress Analytics",
      desc: "Monitor your interview attempts and trace your skill growth over time using high-fidelity chart analytics dashboards.",
      icon: TrendingUp,
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Curated Learning Maps",
      desc: "Discover specialized training paths, video courses, and programming libraries tailored to improve your weak scores.",
      icon: Award,
      color: "from-rose-500 to-pink-500"
    }
  ];

  const steps = [
    { num: "01", title: "Upload Resume", desc: "Submit your PDF or Word document resume. Our system extracts your specific technical credentials and background." },
    { num: "02", title: "Select Job & Level", desc: "Choose your target role (e.g. Frontend Engineer) and difficulty (Beginner, Intermediate, Advanced) for customization." },
    { num: "03", title: "Conduct Mock Interview", desc: "Respond to questions in our ChatGPT-style cockpit via text or voice. Write code live if answering coding prompts." },
    { num: "04", title: "Get Deep Analytics", desc: "Obtain a complete performance scorecard, diagnostic strengths, weakness lists, and study resource recommendations." }
  ];

  const faqs = [
    { q: "How does the Resume Analyzer calculate my ATS score?", a: "The analyzer parses text credentials, compares them against industry-standard templates for your selected role, evaluates formatting layouts, and flags missing keyword competencies that automated parsers filter." },
    { q: "Is the AI mock interviewer customized for non-technical roles?", a: "Yes! You can input any job role (e.g., Product Manager, Sales Lead) during start. The system automatically creates behavioral and scenario-based templates matching those positions." },
    { q: "Can I practice with voice responses instead of writing answers?", a: "Absolutely. Turn on Voice Mode in the Interview Room to use the browser Web Speech Recognition API for vocal transcript recording." },
    { q: "Does the code editor run code locally?", a: "The Monaco code editor supports syntax highlights, live typing, and simulates custom test execution runs to evaluate your programming logic." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 bg-grid transition-all duration-300">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center space-y-8 animate-fade-in">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-500/20 text-xs md:text-sm">
          <Bot size={16} />
          <span>Next-Generation AI Interview Coach Platform</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl leading-none">
          <AnimatedText text="Ace Your Next Interview with" delay={0.1} /> <br />
          <AnimatedText 
            text="Real-Time AI Coaching" 
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent pb-2" 
            delay={0.8}
          />
        </h1>

        <p className="text-base md:text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          Upload your resume to get instant ATS feedback, practice behavioral and technical interview questions in real-time via text or voice, and review your performance breakdown with deep AI analytics.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/signup" className="glass-btn-primary flex items-center space-x-2">
            <span>Get Started for Free</span>
            <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="glass-btn-secondary">
            View Dashboard Demo
          </Link>
        </div>

        {/* Mockup Dashboard Preview */}
        <div className="w-full max-w-5xl pt-12 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 blur-3xl rounded-3xl" />
          <GlassCard className="border border-white/30 dark:border-slate-800/80 p-1 md:p-3 overflow-hidden shadow-2xl relative">
            <div className="bg-slate-900 rounded-xl overflow-hidden shadow-inner border border-slate-800 flex flex-col">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs text-slate-500 font-semibold flex items-center space-x-2">
                  <Terminal size={12} />
                  <span>console_view.tsx</span>
                </div>
                <div className="w-8" />
              </div>
              {/* Static visual representation of dashboard app */}
              <div className="h-[280px] md:h-[400px] bg-slate-900 p-6 text-left flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-36 bg-slate-800 rounded animate-pulse" />
                    <div className="h-6 w-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs px-2.5 py-1 rounded-full font-bold">
                      Active: 94%
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                        <div className="h-4 w-12 bg-slate-800 rounded" />
                        <div className="h-6 w-20 bg-slate-700 rounded" />
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="h-4 w-48 bg-slate-800 rounded" />
                      <div className="h-3 w-80 bg-slate-800 rounded" />
                    </div>
                    <div className="h-10 w-24 bg-indigo-600 rounded-lg" />
                  </div>
                </div>
                <div className="text-xs text-slate-600 border-t border-slate-800/80 pt-4 flex justify-between items-center">
                  <span>🚀 Loaded modules: auth, parser, voice_engine, monaco_editor</span>
                  <span>System load: 0.12ms</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-950/40 border-y border-slate-200/50 dark:border-slate-800/40 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              <AnimatedText text="Powerful Core Modules" />
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              An all-in-one preparation workstation packed with premium features to train your response logic.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <GlassCard key={i} hoverEffect className="flex flex-col space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${f.color} flex items-center justify-center text-white shadow-lg`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-xl">{f.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-grow">
                    {f.desc}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            <AnimatedText text="How It Works" />
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Ace your mock sessions in four quick, interactive stages.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative space-y-4 group">
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent opacity-30 group-hover:opacity-55 transition-opacity duration-200">
                {s.num}
              </div>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-950/40 border-t border-slate-200/50 dark:border-slate-800/40 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              <AnimatedText text="Simple, Transparent Pricing" />
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Select a tier that matches your career development requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <GlassCard className="flex flex-col justify-between space-y-8 relative">
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-500 dark:text-slate-400">Free Tier</h3>
                <div className="text-4xl font-extrabold">$0 <span className="text-sm font-normal text-slate-400">/ forever</span></div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Perfect for beginners testing features.</p>
                <ul className="space-y-2.5 pt-4 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>Upload up to 3 Resumes</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>2 Mock Sessions / Month</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>Basic AI Suggestions</span></li>
                </ul>
              </div>
              <Link to="/signup" className="glass-btn-secondary text-center py-2 text-sm">
                Get Started
              </Link>
            </GlassCard>

            {/* Pro */}
            <GlassCard className="flex flex-col justify-between space-y-8 border-2 border-indigo-500/50 dark:border-indigo-500/80 relative scale-105 shadow-indigo-500/10 shadow-2xl">
              <div className="absolute top-0 right-6 transform -translate-y-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold shadow-md">
                Popular
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-indigo-500">Pro Developer</h3>
                <div className="text-4xl font-extrabold">$19 <span className="text-sm font-normal text-slate-400">/ month</span></div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Comprehensive coaching tool for active job seekers.</p>
                <ul className="space-y-2.5 pt-4 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-indigo-500" /> <span>Unlimited Resume uploads</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-indigo-500" /> <span>Unlimited Mock Sessions</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-indigo-500" /> <span>Full Monaco coding support</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-indigo-500" /> <span>Voice-Interview transcripts</span></li>
                </ul>
              </div>
              <Link to="/signup" className="glass-btn-primary text-center py-2.5 text-sm">
                Unlock Pro Access
              </Link>
            </GlassCard>

            {/* Enterprise */}
            <GlassCard className="flex flex-col justify-between space-y-8 relative">
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-500 dark:text-slate-400">Enterprise</h3>
                <div className="text-4xl font-extrabold">$89 <span className="text-sm font-normal text-slate-400">/ month</span></div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Tailored for teams, bootcamps, and universities.</p>
                <ul className="space-y-2.5 pt-4 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>Everything in Pro tier</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>Admin candidate tracking logs</span></li>
                  <li className="flex items-center space-x-2"><CheckCircle2 size={16} className="text-emerald-500" /> <span>Dedicated custom AI templates</span></li>
                </ul>
              </div>
              <Link to="/signup" className="glass-btn-secondary text-center py-2 text-sm">
                Contact Sales
              </Link>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight flex items-center justify-center space-x-3">
            <HelpCircle className="text-indigo-500" />
            <AnimatedText text="Frequently Asked Questions" />
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Answers to common questions about the platform's analysis capabilities.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <GlassCard key={i} className="p-4 cursor-pointer" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
              <div className="flex items-center justify-between">
                <span className="font-bold text-base md:text-lg">{faq.q}</span>
                <span className="text-indigo-500 font-bold text-xl">{activeFaq === i ? "−" : "+"}</span>
              </div>
              {activeFaq === i && (
                <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/50 dark:border-slate-800/50 mt-3 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Contact & Footer Section */}
      <footer className="border-t border-slate-200/50 dark:border-slate-900 py-12 text-center text-xs text-slate-400 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-semibold text-sm text-slate-300">
            © 2026 AI Interview Coach. Built with FastAPI, React & Gemini.
          </span>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-indigo-400">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400">Terms of Service</a>
            <a href="#" className="hover:text-indigo-400">Support Desk</a>
          </div>
        </div>
      </footer>

    </div>
  );
};
