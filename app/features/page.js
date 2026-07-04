"use client";
import Link from "next/link";
import { Chivo_Mono, Space_Grotesk, Inter } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });
const inter = Inter({ subsets: ["latin"] });

const FEATURES = [
  {
    code: "SPD",
    title: "Fast",
    body: "Paste a link, get your thumbnail back in seconds. No queues, no waiting on renders.",
  },
  {
    code: "PRV",
    title: "Private by default",
    body: "Your links aren't logged or stored. YouTube extraction runs entirely in your browser.",
  },
  {
    code: "SEC",
    title: "Secure",
    body: "No accounts to breach, no passwords to leak — there's nothing of yours sitting on a server.",
  },
  {
    code: "$0",
    title: "Free",
    body: "Every feature, every platform, every resolution — no paywall, no premium tier.",
  },
  {
    code: "5PL",
    title: "5 platforms",
    body: "YouTube, TikTok, Instagram, Pinterest, and X, all from one input.",
  },
  {
    code: "RWD",
    title: "Fully responsive",
    body: "Works the same on your phone, tablet, or desktop — no separate mobile version.",
  },
  {
    code: "N/A",
    title: "No signup",
    body: "No account, no email capture, no verification step. Just paste and download.",
  },
  {
    code: "MAX",
    title: "Highest resolution",
    body: "Thumbly always pulls the best quality available, not a compressed preview.",
  },
];

function FrameCorners({ className = "" }) {
  const corner = "absolute w-3.5 h-3.5 border-[#2F5EFF]";
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${corner} -top-1.5 -left-1.5 border-t-2 border-l-2 rounded-tl-sm`} />
      <span className={`${corner} -top-1.5 -right-1.5 border-t-2 border-r-2 rounded-tr-sm`} />
      <span className={`${corner} -bottom-1.5 -left-1.5 border-b-2 border-l-2 rounded-bl-sm`} />
      <span className={`${corner} -bottom-1.5 -right-1.5 border-b-2 border-r-2 rounded-br-sm`} />
    </div>
  );
}

export default function Features() {
  return (
    <main className={`min-h-screen bg-[#cad2c5] text-[#14151A] px-6 py-16 sm:py-24 ${inter.className}`}>
      <div className="max-w-5xl mx-auto">

        {/* ---------- Header ---------- */}
        <Link
          href="/"
          className={`${chivoMono.className} text-xs text-[#8A8B85] hover:text-[#2F5EFF] transition-colors`}
        >
          ← Back to Thumbly
        </Link>

        <p className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] mt-10 mb-3 text-center`}>
          Why Thumbly
        </p>
        <h1 className={`${spaceGrotesk.className} text-5xl sm:text-6xl font-bold tracking-tight text-center mb-4`}>
          Built to stay out of your way
        </h1>
        <p className="text-[#5B5C57] text-center max-w-lg mx-auto mb-16 leading-relaxed">
          No accounts, no upsells, no tracking. Just a fast, free way to grab
          the thumbnail you came for.
        </p>

        {/* ---------- Feature grid ---------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.code} className="relative group">
              <FrameCorners className="opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="bg-white rounded-2xl border border-[#14151A]/10 p-6 h-full hover:border-[#2F5EFF]/30 transition-colors">
                <span
                  className={`${chivoMono.className} inline-block text-[10px] tracking-[0.15em] text-[#2F5EFF] bg-[#2F5EFF]/[0.07] px-2 py-1 rounded-md mb-4`}
                >
                  {f.code}
                </span>
                <h2 className={`${spaceGrotesk.className} text-lg font-bold mb-2`}>
                  {f.title}
                </h2>
                <p className="text-[#5B5C57] text-sm leading-relaxed">{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ---------- CTA ---------- */}
        <div className="relative mt-20">
          <FrameCorners />
          <div className="bg-white rounded-2xl border border-[#14151A]/10 p-8 sm:p-10 text-center">
            <h2 className={`${spaceGrotesk.className} text-2xl sm:text-3xl font-bold mb-3`}>
              Try it on your next link
            </h2>
            <p className="text-[#5B5C57] text-sm mb-6 max-w-sm mx-auto">
              YouTube, TikTok, Instagram, Pinterest, or X — paste it and see for yourself.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#2F5EFF] text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#1E46E0] active:scale-[0.98] transition-all"
            >
              Get Thumbnails
            </Link>
          </div>
        </div>

        {/* ---------- Footer ---------- */}
        <footer className="mt-20 pt-8 border-t border-[#14151A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`${spaceGrotesk.className} font-bold`}>Thumbly</p>
          <p className={`${chivoMono.className} text-xs text-[#8A8B85]`}>
            © 2026 Thumbly — YouTube · TikTok · Instagram · Pinterest · X
          </p>
        </footer>
      </div>
    </main>
  );
}