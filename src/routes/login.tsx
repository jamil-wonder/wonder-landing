import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Lock, Mail, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginToWonder, openWonderApp } from "@/lib/wonderApi";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const auth = await loginToWonder(email.trim(), password);
      await openWonderApp(auth.access_token, "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to log in.");
      setIsSubmitting(false);
    }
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
              <GoogleAuthButton
                onAuthenticated={async (auth) => {
                  setError("");
                  setIsSubmitting(true);
                  await openWonderApp(auth.access_token, "/");
                }}
                onError={(message) => {
                  setError(message);
                  setIsSubmitting(false);
                }}
              />

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-100"></div>
                <span className="flex-shrink mx-4 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                  or login with email
                </span>
                <div className="flex-grow border-t border-slate-100"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {error}
                  </div>
                )}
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
                    disabled={isSubmitting}
                    className="w-full bg-[var(--m-accent)] hover:bg-blue-600 text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-all cursor-pointer shadow-md shadow-blue-500/10"
                  >
                    {isSubmitting ? "Opening dashboard..." : "Log In"}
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
