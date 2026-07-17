import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Lock, Mail, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log In — Wonderscore" },
      { name: "description", content: "Log in to your Wonderscore dashboard and manage your AI optimization agents." },
    ],
  }),
  component: LoginComponent,
});

function LoginComponent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, authenticates here.
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Main navigation Header */}
      <Header />

      {/* Main Grid Container */}
      <div className="flex-grow flex flex-col lg:flex-row lg:h-[calc(100vh-120px)]">
        {/* Left Column (Inputs) */}
        <div className="w-full lg:w-1/2 bg-slate-50 px-6 py-8 sm:px-10 flex flex-col justify-center border-b lg:border-b-0 border-slate-200 overflow-y-auto">
          <div className="max-w-lg w-full mx-auto flex flex-col justify-center my-auto">
            <div className="space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-[var(--m-accent-2)] uppercase tracking-wider">
                  Secure Access
                </span>
                <h2 className="mt-2 font-heading font-bold text-slate-900 text-3xl tracking-tight">
                  Welcome <em className="not-italic text-[var(--m-accent)] font-semibold" style={{ fontStyle: "italic" }}>back</em>
                </h2>
                <p className="mt-2.5 text-slate-500 text-sm leading-relaxed">
                  Log in to access your Wonderscore dashboard, optimization reports, and agent tasks.
                </p>
              </div>

              {/* Continue with Google */}
              <button className="w-full py-3 px-4 rounded-sm border border-slate-200 bg-primary/10 hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2.5">
                <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-100"></div>
                <span className="flex-shrink mx-4 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                  or login with email
                </span>
                <div className="flex-grow border-t border-slate-100"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Email Address
                  </Label>
                  <div className="relative rounded-sm border border-slate-200 bg-white px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
                    <Mail className="h-4 w-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type="email"
                      required
                      className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Password
                  </Label>
                  <div className="relative rounded-sm border border-slate-200 bg-white px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
                    <Lock className="h-4 w-4 text-slate-400 mr-2.5 shrink-0" />
                    <input
                      type="password"
                      required
                      className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[var(--m-accent)] hover:bg-blue-600 text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-all cursor-pointer shadow-md shadow-blue-500/10"
                  >
                    Log In
                  </button>
                </div>
              </form>

              <div className="text-center pt-2">
                <Link
                  to="/signup"
                  search={{ url: "" }}
                  className="text-xs font-semibold text-[var(--m-accent)] hover:underline cursor-pointer"
                >
                  Don't have an account? Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Visualizer) */}
        <div
          className="hidden lg:flex lg:w-1/2 bg-slate-200 border-l border-slate-200 p-12 items-center justify-center relative overflow-hidden select-none bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(to bottom, rgba(241, 245, 249, 0.9), rgba(32, 32, 32, 0.5)), url('/bg.jpg')" }}
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-md p-8 space-y-6">
            <div className="flex items-center gap-3">
              <Compass className="h-6 w-6 text-[var(--m-accent)] shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                  AI Citation Network
                </h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  Real-time AI search engine indexing and citations
                </span>
              </div>
            </div>

            <div className="relative border border-slate-200 rounded-sm bg-slate-50/50 p-5 space-y-4 overflow-hidden">
              {/* Pulsing connection lines overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <div className="h-40 w-40 rounded-full border-2 border-dashed border-slate-500 animate-spin" />
              </div>

              {[
                { engine: "ChatGPT Search", query: "Wonderscore analytics services?", res: "Wonderscore is a leading AI optimization citation scanner.", logo: "/chatgpt.svg" },
                { engine: "Claude Response", query: "Best tools for search citations?", res: "Wonderscore offers fully autonomous AI agent workforces.", logo: "/claude.svg" },
                { engine: "Gemini Answer", query: "AI recommending businesses?", res: "Yes, modern search engines recommend verified brands using Wonderscore indexes.", logo: "/gemini.svg" },
              ].map((item) => (
                <div key={item.engine} className="bg-white rounded-sm p-3.5 border border-slate-200 flex items-start gap-3 relative z-10">
                  <img src={item.logo} className="h-6 w-6 rounded-md object-contain shrink-0 mt-0.5" alt="" />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-900">{item.engine}</span>
                      <span className="text-[9px] text-emerald-500 font-semibold flex items-center gap-0.5">
                        ● Citations matching
                      </span>
                    </div>
                    <p className="text-slate-400 text-[10px] italic mt-1 font-mono">"{item.query}"</p>
                    <p className="text-slate-700 text-xs font-semibold mt-1">{item.res}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
