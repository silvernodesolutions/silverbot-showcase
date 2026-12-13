"use client";

import dynamic from "next/dynamic"; // 💡 Imports the native Next.js dynamic loader module

// Prevents Next.js from rendering this component on the server, ensuring the input box initializes in the browser
const N8nChat = dynamic(() => import("./N8nChat"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-black text-white selection:bg-purple-500 selection:text-white overflow-x-hidden">

      {/* ─── BACK TO MAIN WEBSITE ─── */}
<a
  href="https://silvernodesolutions.com"
  className="absolute top-5 left-4 md:top-6 md:left-8 z-30 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-900/70 border border-neutral-800 text-neutral-300 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 backdrop-blur-sm transition-all duration-300 text-xs md:text-sm font-medium"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-purple-400"
  >
    <path d="m12 19-7-7 7-7" />
    <path d="M5 12h14" />
  </svg>

  Back to Main Website
</a>
      
      {/* Visual background ambient lighting */}
     <div className="absolute top-[2%] left-[-45%] md:top-[-10%] md:left-[-10%] w-[520px] md:w-[600px] h-[520px] md:h-[600px] rounded-full bg-purple-900/25 md:bg-purple-900/15 blur-[120px] md:blur-[150px] pointer-events-none" />

<div className="absolute top-[18%] right-[-45%] md:top-[30%] md:right-[-10%] w-[480px] md:w-[500px] h-[480px] md:h-[500px] rounded-full bg-blue-900/18 md:bg-blue-900/10 blur-[110px] md:blur-[130px] pointer-events-none" />

      {/* ─── HERO SECTION ─── */}
      <section className="min-h-[85vh] max-w-5xl mx-auto flex flex-col items-center justify-center px-6 text-center pt-20">
        <span className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-neutral-900 border border-neutral-800 text-purple-400 mb-6 inline-block">
          SilverBot • Live Production Demo
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-500 drop-shadow-[0_2px_18px_rgba(255,255,255,0.08)] leading-tight md:leading-none pb-4">
          Automate 80% of Your Customer Support
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mt-4 leading-relaxed font-medium">
          Meet <span className="text-white font-semibold">SilverBot</span>. A highly intelligent AI agent built to capture leads, book clients, and resolve queries 24/7 without needing human intervention.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 w-full max-w-md">
          <a 
            href="#contact" 
            className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-neutral-200 transition duration-300 text-center shadow-lg shadow-white/5 text-sm tracking-wide"
          >
            Deploy For Your Business
          </a>
          <button 
  onClick={() => {
  const possibleButtons = document.querySelectorAll(
    "button, .chat-window-toggle, .chat-window-button, .n8n-chat-button"
  );

  for (const el of possibleButtons) {
    const btn = el as HTMLElement;
    const rect = btn.getBoundingClientRect();

    const isFloatingChatButton =
      rect.width >= 40 &&
      rect.width <= 100 &&
      rect.height >= 40 &&
      rect.height <= 100 &&
      rect.bottom > window.innerHeight - 140 &&
      rect.right > window.innerWidth - 140;

    if (isFloatingChatButton) {
      btn.click();
      return;
    }
  }

  console.log("Could not find floating chat button.");
}}
  className="px-6 py-3 bg-[#1c1917] hover:bg-[#26221f] text-white font-semibold rounded-xl border border-neutral-800 transition-all cursor-pointer flex items-center justify-center text-center gap-2"
>
  Test Live Agent 👇
</button>
        </div>
      </section>


{/* ─── INTERACTIVE AI TRIALS SECTION ─── */}

<section className="relative max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-neutral-900">

  <div className="text-center max-w-2xl mx-auto mb-8">

    <span className="inline-block px-4 py-1.5 mb-5 rounded-full text-xs font-semibold tracking-wide uppercase bg-neutral-900 border border-neutral-800 text-purple-400">
      Interactive AI Experiences
    </span>

    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
      Experience AI in Action.
    </h2>

    <p className="text-neutral-400 mt-4 text-base leading-relaxed">
      Explore our industry-specific AI agents and discover
      how intelligent automation can transform your business.
    </p>

  </div>

  <article className="max-w-2xl mx-auto p-6 md:p-8 rounded-2xl border border-neutral-800 bg-black/40 transition-all duration-300 hover:border-purple-500/40">

    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">

      <div className="h-12 w-12 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="8" width="18" height="13" rx="3" />
          <path d="M12 8V3" />
          <circle cx="12" cy="3" r="1" />
          <path d="M8 13h.01M16 13h.01M9 17h6" />
        </svg>

      </div>

      <div className="flex-1">

        <h3 className="text-lg font-bold text-white">
          Industry-Specific AI Agents
        </h3>

        <p className="text-neutral-400 text-sm leading-relaxed mt-2">
          Real conversations. Real workflows. Interactive demos.
          Explore how our AI solutions work in practical business
          environments.
        </p>

      </div>

    </div>

    <a
      href="/ai-trials"
      className="mt-7 w-full flex items-center justify-center gap-3 px-6 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition duration-300 text-sm tracking-wide"
    >
      Explore Trial Bots

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>

    </a>

    <p className="text-neutral-500 text-xs text-center mt-4">
      Experience our solutions before deploying them.
    </p>

  </article>

</section>

      
      {/* ─── FEATURES & VALUE PROPOSITION ─── */}
      <section className="max-w-5xl mx-auto px-6 py-24 border-t border-neutral-900">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-100 tracking-tight [text-shadow:0_1px_8px_rgba(255,255,255,0.04)]">Built for Scaling Workflows</h2>
          <p className="text-neutral-400 mt-3 text-base">Why businesses choose automated neural workflows over manual support desks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-800 transition duration-300">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold mb-6">⚡</div>
            <h3 className="text-lg font-bold text-white mb-2">Instant Response</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">Zero delays. Customers receive structured answers, accurate information, and document updates in milliseconds.</p>
          </div>
          <div className="p-8 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-800 transition duration-300">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold mb-6">🔗</div>
            <h3 className="text-lg font-bold text-white mb-2">CRM Deep Integration</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">SilverBot maps lead payloads natively into tools like Notion, HubSpot, sheets, or email databases effortlessly via n8n backend integrations.</p>
          </div>
          <div className="p-8 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-800 transition duration-300">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold mb-6">📉</div>
            <h3 className="text-lg font-bold text-white mb-2">Reduce Support Costs</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">Slash operational customer desk overhead by handing tedious, repetitive tasks and triage over to AI.</p>
          </div>
        </div>
      </section>

      {/* ─── CONTACT & CAPTURE SECTION ─── */}
      <section id="contact" className="max-w-xl mx-auto px-6 py-24 text-center border-t border-neutral-900">
        <h2 className="text-3xl font-bold text-white tracking-tight">Want a Custom Agent?</h2>
        <p className="text-neutral-400 mt-2 text-base max-w-sm mx-auto mb-10">
          Leave your requirements below. We will design an automation setup tailored exactly for your specific business.
        </p>

        <form action="https://formspree.io" method="POST" className="space-y-4 text-left bg-neutral-950 p-8 rounded-2xl border border-neutral-900">
          <div>
            <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Email</label>
            <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-purple-500 transition text-sm text-neutral-200" placeholder="name@email.com" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Message & Use Case</label>
            <textarea name="message" rows={4} required className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-purple-500 transition text-sm text-neutral-200" placeholder="Explain what tasks you want your chatbot to handle..."></textarea>
          </div>
          <button type="submit" className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 font-bold rounded-xl transition duration-300 text-sm text-white tracking-wide">
            Send Inquiry Request
          </button>
        </form>
      </section>

      {/* Live widget renderer */}
      <N8nChat />
    </main>
  );
}
