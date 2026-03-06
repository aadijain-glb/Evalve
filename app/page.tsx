"use client";

import Link from "next/link";
import { Mic, Brain, Target, Server } from "lucide-react";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    icon: Mic,
    title: "Longer Interviews",
    desc: "Handles longer conversations without breaking context",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    desc: "Enables Context-aware evaluation of the interviewee's performance",
  },
  {
    icon: Target,
    title: "Personalized Feedback",
    desc: "Detailed improvement insights as per the conversation",
  },
  {
    icon: Server,
    title: "Scalable Architecture",
    desc: "Handles 1000+ sessions at scale with several types of different interview domains",
  },
];

const stats = [
  { value: "1000+", label: "Concurrent Interviews" },
  { value: "250k", label: "Max Token Handling" },
  { value: "90%+", label: "Scenario Coverage" },
  { value: "50%", label: "Faster Preparation" },
];

export default function Home() {
  return (
    <div className="min-h-screen relative bg-[#f5f0e8] noise-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-16 pt-40 pb-24 max-w-7xl mx-auto z-10">
        <div className="text-center space-y-6 mb-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#16a34a]/10 border border-[#16a34a]/30 rounded-md mb-4">
              <span className="w-2 h-2 rounded-full bg-[#16a34a]"></span>
              <span className="font-mono-accent text-[#16a34a] text-xs">AI-Powered Mock Interviews</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={50}>
            <h1 className="text-7xl font-bold text-[#1a1a1a] tracking-tight leading-tight">
              Practice.{" "}
              <span className="text-[#16a34a]">Improve.</span>
              <br />
              Get Hired.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="font-mono-accent text-[#6b6b6b] max-w-2xl mx-auto">
              A voice-powered AI interview platform with adaptive follow-up questioning and intelligent feedback.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="text-[#999] text-sm">
              50+ interview scenarios. AI-powered feedback. No BS.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="flex items-center justify-center gap-4 mt-8">
              <Link
                href="/setup"
                className="px-8 py-4 bg-[#16a34a] text-white font-bold rounded-md hover:bg-[#15803d] transition-all transform hover:scale-[1.02] flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-white/80"></span>
                Set Up Your Interview
              </Link>

            </div>
          </ScrollReveal>
          <ScrollReveal delay={250}>
            <p className="text-[#999] text-xs font-mono-accent mt-4">
              ✓ No account required. Free interview in 60 seconds.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[#1a1a1a]/10 mx-16"></div>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-16 py-24 max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <p className="font-mono-accent text-[#6b6b6b] text-center mb-4 text-xs">Simple 3-step process</p>
          <h2 className="text-5xl font-bold text-[#1a1a1a] text-center mb-16">
            How It <span className="text-[#16a34a]">Works</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal delay={0}>
            <div className="bg-white rounded-xl p-8 border border-[#1a1a1a]/15 card-lift h-full text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#16a34a] text-white rounded-full flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div className="w-16 h-16 bg-[#16a34a]/10 border border-[#16a34a]/20 rounded-full flex items-center justify-center mx-auto mb-6 mt-2">
                <Target className="w-8 h-8 text-[#16a34a]" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                Choose Your Role
              </h3>
              <p className="text-[#6b6b6b] text-sm leading-relaxed">
                Select your target job role, experience level, and the specific skills you want to practice.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="bg-white rounded-xl p-8 border border-[#1a1a1a]/15 card-lift h-full text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#16a34a] text-white rounded-full flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div className="w-16 h-16 bg-[#16a34a]/10 border border-[#16a34a]/20 rounded-full flex items-center justify-center mx-auto mb-6 mt-2">
                <Mic className="w-8 h-8 text-[#16a34a]" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                Start Interview
              </h3>
              <p className="text-[#6b6b6b] text-sm leading-relaxed">
                Engage in a realistic voice-based interview with our AI interviewer that adapts to your responses.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-white rounded-xl p-8 border border-[#1a1a1a]/15 card-lift h-full text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#16a34a] text-white rounded-full flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div className="w-16 h-16 bg-[#16a34a]/10 border border-[#16a34a]/20 rounded-full flex items-center justify-center mx-auto mb-6 mt-2">
                <Brain className="w-8 h-8 text-[#16a34a]" />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                AI Feedback
              </h3>
              <p className="text-[#6b6b6b] text-sm leading-relaxed">
                Receive detailed, personalized feedback on your performance with actionable improvement tips.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[#1a1a1a]/10 mx-16"></div>

      {/* Features Section */}
      <section id="features" className="px-16 py-24 max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <p className="font-mono-accent text-[#6b6b6b] text-center mb-4 text-xs">What makes Evalvue different</p>
          <h2 className="text-5xl font-bold text-[#1a1a1a] text-center mb-16">
            The Future of <span className="text-[#16a34a]">Interviews</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <div className="bg-white rounded-xl p-8 border border-[#1a1a1a]/15 card-lift h-full">
                <div className="w-14 h-14 bg-[#16a34a]/10 border border-[#16a34a]/20 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-[#16a34a]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#6b6b6b] text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[#1a1a1a]/10 mx-16"></div>

      {/* IDE Section */}
      <section id="ide" className="px-16 py-24 max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#16a34a]/10 border border-[#16a34a]/30 rounded-md mb-6 animate-float">
              <Brain className="w-4 h-4 text-[#16a34a]" />
              <span className="font-mono-accent text-[#16a34a] text-xs">Coming Soon</span>
            </div>
            <h2 className="text-5xl font-bold text-[#1a1a1a] mb-4">
              Integrated AI-Powered IDE
            </h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              AI coding rounds with live execution and real-time code analysis
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className="retro-terminal mt-12">
            <div className="terminal-header">
              <div className="terminal-dot bg-[#ff5f57]"></div>
              <div className="terminal-dot bg-[#febc2e]"></div>
              <div className="terminal-dot bg-[#28c840]"></div>
              <span className="ml-4 text-gray-500 text-xs font-mono">solution.py</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {/* Code Editor */}
              <div className="lg:col-span-2 p-5 font-mono text-sm overflow-x-auto">
                <div className="flex">
                  <div className="text-gray-600 pr-4 text-right select-none">
                    {Array.from({ length: 13 }, (_, i) => (
                      <div key={i} className="leading-6">{i + 1}</div>
                    ))}
                  </div>
                  <div className="flex-1 text-gray-300">
                    <div className="leading-6"><span className="text-purple-400">def</span> <span className="text-[#22c55e]">find_max_path_sum</span><span className="text-white">(</span><span className="text-yellow-400">root</span><span className="text-white">):</span></div>
                    <div className="leading-6 pl-4"><span className="text-gray-500"># Hard: Binary Tree Maximum Path Sum</span></div>
                    <div className="leading-6 pl-4"><span className="text-purple-400">if</span> <span className="text-yellow-400">root</span> <span className="text-white">is</span> <span className="text-purple-400">None</span><span className="text-white">:</span></div>
                    <div className="leading-6 pl-8"><span className="text-purple-400">return</span> <span className="text-[#22c55e]">0</span></div>
                    <div className="leading-6"></div>
                    <div className="leading-6 pl-4"><span className="text-yellow-400">max_sum</span> <span className="text-white">=</span> <span className="text-yellow-400">float</span><span className="text-white">(</span><span className="text-[#22c55e]">&apos;-inf&apos;</span><span className="text-white">)</span></div>
                    <div className="leading-6"></div>
                    <div className="leading-6 pl-4"><span className="text-purple-400">def</span> <span className="text-[#22c55e]">dfs</span><span className="text-white">(</span><span className="text-yellow-400">node</span><span className="text-white">):</span></div>
                    <div className="leading-6 pl-8"><span className="text-purple-400">nonlocal</span> <span className="text-yellow-400">max_sum</span></div>
                    <div className="leading-6 pl-8"><span className="text-yellow-400">left</span> <span className="text-white">=</span> <span className="text-[#22c55e]">max</span><span className="text-white">(</span><span className="text-[#22c55e]">0</span><span className="text-white">,</span> <span className="text-[#22c55e]">dfs</span><span className="text-white">(</span><span className="text-yellow-400">node</span><span className="text-white">.</span><span className="text-yellow-400">left</span><span className="text-white">))</span></div>
                    <div className="leading-6 pl-8"><span className="text-yellow-400">right</span> <span className="text-white">=</span> <span className="text-[#22c55e]">max</span><span className="text-white">(</span><span className="text-[#22c55e]">0</span><span className="text-white">,</span> <span className="text-[#22c55e]">dfs</span><span className="text-white">(</span><span className="text-yellow-400">node</span><span className="text-white">.</span><span className="text-yellow-400">right</span><span className="text-white">))</span></div>
                    <div className="leading-6 pl-8"><span className="text-purple-400">return</span> <span className="text-yellow-400">node</span><span className="text-white">.</span><span className="text-yellow-400">val</span> <span className="text-white">+</span> <span className="text-[#22c55e]">max</span><span className="text-white">(</span><span className="text-yellow-400">left</span><span className="text-white">,</span> <span className="text-yellow-400">right</span><span className="text-white">)</span><span className="cursor-blink"></span></div>
                    <div className="leading-6"></div>
                  </div>
                </div>
              </div>

              {/* Test Cases Panel */}
              <div className="border-l border-gray-700 p-5">
                <h3 className="text-white font-semibold mb-3 text-sm">Test Cases</h3>
                <div className="space-y-2 text-xs">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 rounded-full bg-[#28c840]"></div>
                      <span>Test Case {n}: Passed</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-2 h-2 rounded-full bg-[#febc2e]"></div>
                    <span>Test Case 5: Running...</span>
                  </div>
                  {[6, 7].map((n) => (
                    <div key={n} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                      <span>Test Case {n}: Pending</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-gray-500 mt-3 pt-2 border-t border-gray-700">
                    <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                    <span>Hidden Tests: 3</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mt-5">
                  <button className="px-4 py-2 bg-[#16a34a] text-white text-xs font-bold rounded flex items-center justify-center gap-2">
                    ▶ Run
                  </button>
                  <button className="px-4 py-2 bg-[#1a1a1a] border border-gray-600 text-white text-xs font-bold rounded flex items-center justify-center gap-2">
                    ✓ Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="text-center mt-10">
            <button className="px-8 py-4 bg-[#16a34a] text-white font-bold rounded-md hover:bg-[#15803d] transition-all transform hover:scale-[1.02]">
              Join Beta Waitlist
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* Divider */}
      <div className="border-t border-[#1a1a1a]/10 mx-16"></div>

      {/* Footer */}
      <footer className="px-16 pt-16 pb-8 border-t border-[#1a1a1a]/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <span className="text-lg font-bold text-[#1a1a1a]">Evalvue</span>
              </Link>
              <p className="text-[#999] text-sm leading-relaxed">
                AI-powered interview platform. Practice smarter, interview better.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-mono-accent text-[#1a1a1a] font-semibold mb-4 text-xs">Product</h4>
              <ul className="space-y-2.5 list-none">
                <li><Link href="/interview" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Mock Interview</Link></li>
                <li><Link href="/#features" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Features</Link></li>
                <li><Link href="/#ide" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">IDE Beta</Link></li>
                <li><Link href="/enterprise" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Enterprise</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-mono-accent text-[#1a1a1a] font-semibold mb-4 text-xs">Company</h4>
              <ul className="space-y-2.5 list-none">
                <li><a href="#" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Careers</a></li>
                <li><a href="mailto:enterprise@iris.ai" className="text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-mono-accent text-[#1a1a1a] font-semibold mb-4 text-xs">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 rounded-md border border-[#1a1a1a]/15 flex items-center justify-center text-[#6b6b6b] hover:text-[#1a1a1a] hover:border-[#1a1a1a]/40 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-md border border-[#1a1a1a]/15 flex items-center justify-center text-[#6b6b6b] hover:text-[#1a1a1a] hover:border-[#1a1a1a]/40 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-md border border-[#1a1a1a]/15 flex items-center justify-center text-[#6b6b6b] hover:text-[#1a1a1a] hover:border-[#1a1a1a]/40 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Divider + Copyright */}
          <div className="border-t border-[#1a1a1a]/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[#999] text-xs font-mono-accent">
                © 2026 Evalvue - AI Interview Platform - Made with ❤️ by Shorya Gupta
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-[#999] hover:text-[#1a1a1a] transition-colors text-xs font-mono-accent">Privacy Policy</a>
                <a href="#" className="text-[#999] hover:text-[#1a1a1a] transition-colors text-xs font-mono-accent">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
