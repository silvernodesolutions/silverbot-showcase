
import type { Metadata } from "next";
import Image from "next/image";

const baseUrl = "https://showcase.silvernodesolutions.com";

export const metadata: Metadata = {
  title: {
    absolute: "Explore AI Trial Bots | Silvernode Solutions",
  },

  description:
    "Explore interactive, industry-specific AI agents built by Silvernode Solutions. Experience intelligent business automation in action.",

  alternates: {
    canonical: `${baseUrl}/ai-trials`,
  },

  openGraph: {
    type: "website",
    title: "Explore Our AI Agents | Silvernode Solutions",
    description:
      "Real conversations. Real workflows. Interactive AI demos.",
    url: `${baseUrl}/ai-trials`,
    siteName: "Silvernode Solutions",
    images: [
      {
        url: `${baseUrl}/restaurant-ai/opengraph-image`,
        width: 1200,
        height: 627,
        alt: "Silvernode Solutions AI Agent Showcase",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Explore Our AI Agents | Silvernode Solutions",
    description:
      "Experience intelligent business automation in action.",
    images: [
      `${baseUrl}/restaurant-ai/opengraph-image`,
    ],
  },
};


 // ─── AI TRIAL DIRECTORY ───

type Trial = {
  id: string;
  industry: string;
  name: string;
  description: string;
  image: string;
  edition: string;
  features: string[];
  demoUrl: string;
  solutionUrl?: string;
};

const trials: Trial[] = [
  {
    id: "restaurant-ai",

    industry: "Restaurants & Hospitality",

    name: "Restaurant WhatsApp AI",

    description:
      "Turn your restaurant’s WhatsApp into an intelligent ordering assistant that handles customer conversations, menus and orders.",

    image: "/restaurant-ai/opengraph-image",

    edition: "🇵🇭 Philippines Edition",

    features: [
      "Digital Menus & Prices",
      "Instant Customer Support",
      "Delivery & Pickup Orders",
      "Smart Recommendations",
      "Multilingual Support",
      "Customizable Workflows",
    ],

    demoUrl:
      "https://typebot.co/silvernode-solutions-salo-salo-kitchen-trial-ujpx41a",

    solutionUrl: "/restaurant-ai",
  },

  
{
  id: "hvac-ai",

  industry: "HVAC & Roofing",

  name: "HVAC & Roofing AI",

  description:
    "Turn customer inquiries into qualified leads, estimate requests and scheduled appointments with an intelligent AI assistant.",

  image: "/hvac-ai.png",

  edition: "Northline HVAC & Roofing — Demo Business",

  features: [
    "Smart Lead Qualification",
    "Estimate & Quote Requests",
    "Appointment Scheduling",
    "Inspection Bookings",
    "24/7 Customer Support",
    "Customizable Workflows",
  ],

  demoUrl:
    "https://typebot.co/silvernode-solutions-northline-hvac-roofing-trial-ev7mhcg",

  solutionUrl: "/hvac-ai",
},
];


// ─── WHATSAPP CONTACT ───

const whatsappUrl =
  "https://wa.me/19547028976?text=Hello%20Silvernode%20Solutions%21%20I%20am%20interested%20in%20a%20custom%20AI%20agent%20for%20my%20business.";

// ─── PAGE COMPONENT ───

export default function AITrialsPage() {
  return (
    <main className="relative min-h-screen w-full bg-black text-white overflow-x-hidden selection:bg-purple-500 selection:text-white">

      {/* Ambient background lighting */}

      <div className="absolute top-0 left-[-200px] w-[450px] h-[450px] rounded-full bg-purple-900/20 blur-[140px] pointer-events-none" />

      <div className="absolute top-[30%] right-[-200px] w-[450px] h-[450px] rounded-full bg-blue-900/10 blur-[140px] pointer-events-none" />

      {/* Navigation */}

      <nav className="relative max-w-6xl mx-auto px-6 pt-8 flex flex-wrap items-center justify-between gap-4">

        <a
          href="/"
          className="text-neutral-400 hover:text-white transition text-sm font-medium"
        >
          ← Back to Showcase
        </a>

        <p className="text-white text-xs font-semibold tracking-widest">
          SILVERNODE SOLUTIONS
        </p>

      </nav>

      {/* Hero */}

      <section className="relative max-w-4xl mx-auto px-6 pt-20 pb-14 text-center">

        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-neutral-900 border border-neutral-800 text-purple-400 mb-6">
          Interactive AI Showcase
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Explore Our AI Agents.
        </h1>

        <p className="text-neutral-400 text-base md:text-lg max-w-2xl mx-auto mt-5 leading-relaxed">
          Discover intelligent automation built for real businesses.
          Explore our interactive demos and experience what AI can
          do for your industry.
        </p>

        <p className="text-neutral-500 text-sm mt-5">
          {trials.length} Interactive{" "}
          {trials.length === 1 ? "Trial" : "Trials"} Available
        </p>

      </section>

      {/* Trial cards */}

      <section className="relative max-w-6xl mx-auto px-6 pb-20">

        <div className="flex flex-wrap justify-center gap-6">

          {trials.map((trial) => (

            <article
              key={trial.id}
              className="w-full max-w-[520px] overflow-hidden rounded-2xl border border-neutral-800 bg-black/50 hover:border-purple-500/40 transition-all duration-300"
            >

              {/* Industry and status */}

              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-2">

                <p className="text-purple-400 text-xs font-semibold uppercase tracking-wide">
                  {trial.industry}
                </p>

                <p className="text-emerald-400 text-xs font-medium">
                  ● Live Trial
                </p>

              </div>

              {/* Promotional preview */}

              <Image
                src={trial.image}
                alt={trial.name}
                width={1200}
                height={627}
                unoptimized
                className="w-full h-auto block border-y border-neutral-800"
              />

              {/* Trial information */}

              <div className="p-5 md:p-6">

                <h2 className="text-2xl font-bold text-white tracking-tight">
                  {trial.name}
                </h2>

                <p className="text-neutral-400 text-sm leading-relaxed mt-3">
                  {trial.description}
                </p>

                {/* Features */}

                <ul className="flex flex-wrap gap-x-4 gap-y-3 mt-6 mb-6">

                  {trial.features.map((feature) => (

                    <li
                      key={feature}
                      className="w-full sm:w-[calc(50%-8px)] flex items-start gap-2 text-neutral-300 text-xs leading-relaxed"
                    >
                      <span className="text-emerald-400">
                        ✓
                      </span>

                      {feature}
                    </li>

                  ))}

                </ul>

                {/* Edition */}

                <p className="text-neutral-400 text-xs mb-4">
                  {trial.edition}
                </p>

                {/* Demo button */}

                <a
                  href={trial.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1 w-full px-5 py-4 bg-[#075e54] hover:bg-[#064b43] text-white rounded-xl transition duration-300 text-center"
                >

                  <strong className="text-sm tracking-wide">
                    ▶ SEE IT IN ACTION
                  </strong>

                  <span className="text-xs text-white/80">
                    Try our interactive demo
                  </span>

                </a>

                {/* Solution landing page */}

                <a
                  href={trial.solutionUrl}
                  className="mt-3 flex items-center justify-center w-full px-5 py-3.5 border border-neutral-800 hover:border-purple-500/60 hover:bg-purple-500/5 rounded-xl text-white text-sm font-semibold transition duration-300"
                >
                  Explore Solution →
                </a>

              </div>

            </article>

          ))}

        </div>

        {/* Future trials */}

        <article className="max-w-2xl mx-auto mt-10 px-6 py-8 border border-dashed border-neutral-800 rounded-2xl text-center">

          <p className="text-2xl mb-3">
            ✦
          </p>

          <h3 className="text-white font-semibold">
            More AI Agents Coming Soon
          </h3>

          <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
            We are developing new industry-specific AI experiences
            to help businesses automate their everyday workflows.
          </p>

        </article>

      </section>

      {/* Contact */}

      <section className="relative max-w-3xl mx-auto px-6 py-14 text-center border-t border-neutral-900">

        <h2 className="text-3xl font-bold text-white tracking-tight">
          Need a Custom AI Agent?
        </h2>

        <p className="text-neutral-400 mt-4 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Every business is different. Let us build an intelligent
          automation solution tailored to your industry,
          requirements and workflows.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-2 mt-7 px-8 py-4 bg-[#128348] hover:bg-[#0d703c] rounded-xl text-white transition duration-300"
        >

          <strong className="text-sm">
            MESSAGE US ON WHATSAPP
          </strong>

          <span className="text-base font-semibold">
            +1 954 702 8976
          </span>

        </a>

      </section>

      {/* Footer */}

      <footer className="relative max-w-5xl mx-auto px-6 py-10 border-t border-neutral-900 text-center">

        <p className="text-white text-sm font-semibold tracking-wider">
          SILVERNODE SOLUTIONS
        </p>

        <p className="text-neutral-400 text-xs mt-2">
          AI &amp; Business Automation
        </p>

        <p className="text-neutral-500 text-xs mt-3">
          Available for Businesses Worldwide
        </p>

        <a
          href="https://silvernodesolutions.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-purple-400 hover:text-purple-300 text-xs mt-4 transition"
        >
          Visit Our Website →
        </a>

      </footer>

    </main>
  );
}
