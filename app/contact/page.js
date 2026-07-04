"use client";
import Link from "next/link";
import { Chivo_Mono, Space_Grotesk, Inter } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });
const inter = Inter({ subsets: ["latin"] });

const EMAIL = "m.junaidkhan.dev@gmail.com";

const SOCIALS = [
  { label: "GitHub", handle: "@M-junaid-kha", href: "https://github.com/M-junaid-kha" },
  { label: "Instagram", handle: "@your.handle", href: "https://instagram.com/your.handle" },
  { label: "LinkedIn", handle: "Junaid Khan", href: "https://linkedin.com/in/your-handle" },
];

// Reused viewfinder-corner motif for visual consistency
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

export default function ContactUs() {
  return (
    <main className={`min-h-screen bg-[#cad2c5] text-[#14151A] px-6 py-16 sm:py-24 ${inter.className}`}>
      <div className="max-w-2xl mx-auto">

        {/* ---------- Header ---------- */}
        <Link
          href="/"
          className={`${chivoMono.className} text-xs text-[#8A8B85] hover:text-[#2F5EFF] transition-colors`}
        >
          ← Back to Thumbly
        </Link>

        <p className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] mt-10 mb-3`}>
          Get in touch
        </p>
        <h1 className={`${spaceGrotesk.className} text-4xl sm:text-5xl font-bold tracking-tight mb-4`}>
          Contact Us
        </h1>
        <p className="text-[#5B5C57] leading-relaxed mb-14">
          Thumbly is built and maintained by one person, from Karachi, Pakistan.
          Reach out directly — every message goes straight to my inbox.
        </p>

        {/* ---------- Email (primary) ---------- */}
        <div className="relative mb-6">
          <FrameCorners />
          <a
            href={`mailto:${EMAIL}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-2xl border border-[#14151A]/10 p-6 hover:border-[#2F5EFF]/30 transition-colors group"
          >
            <div>
              <p className={`${chivoMono.className} text-[10px] uppercase tracking-[0.2em] text-[#8A8B85] mb-1.5`}>
                Email
              </p>
              <p className={`${spaceGrotesk.className} text-lg sm:text-xl font-bold break-all`}>
                {EMAIL}
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 text-[#2F5EFF] text-sm font-medium">
              Say hello
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </a>
        </div>

        {/* ---------- Location ---------- */}
        <div className="flex items-center gap-3 mb-14 px-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2F5EFF]" />
          <p className={`${chivoMono.className} text-xs text-[#5B5C57]`}>
            Based in Karachi, Pakistan
          </p>
        </div>

        {/* ---------- Got an idea section ---------- */}
        <div className="relative mb-14">
          <FrameCorners />
          <div className="bg-white rounded-2xl border border-[#14151A]/10 p-6 sm:p-8">
            <p className={`${chivoMono.className} text-[10px] uppercase tracking-[0.2em] text-[#2F5EFF] mb-3`}>
              Got an idea?
            </p>
            <h2 className={`${spaceGrotesk.className} text-2xl font-bold mb-3`}>
              Tell me what Thumbly should do next
            </h2>
            <p className="text-[#5B5C57] text-sm leading-relaxed mb-6">
              A platform I should add, a feature that's missing, a bug that's bugging you —
              I read everything. Send your idea to the email above and I'll get back to you.
            </p>
            <a
              href={`mailto:${EMAIL}?subject=Idea for Thumbly`}
              className="inline-flex items-center gap-2 bg-[#2F5EFF] text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#1E46E0] active:scale-[0.98] transition-all"
            >
              Send an idea
            </a>
          </div>
        </div>

        {/* ---------- Socials ---------- */}
        <div>
          <p className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] mb-4`}>
            Elsewhere
          </p>
          <div className="grid sm:grid-cols-3 gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl border border-[#14151A]/10 p-4 hover:border-[#2F5EFF]/30 transition-colors"
              >
                <p className={`${chivoMono.className} text-[10px] uppercase tracking-[0.2em] text-[#8A8B85] mb-1`}>
                  {s.label}
                </p>
                <p className={`${spaceGrotesk.className} font-bold text-sm`}>{s.handle}</p>
              </a>
            ))}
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