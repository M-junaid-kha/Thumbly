"use client";
import Link from "next/link";
import { Chivo_Mono, Space_Grotesk, Inter } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"] });
const inter = Inter({ subsets: ["latin"] });

const SECTIONS = [
  {
    title: "What we don't collect",
    body: null,
    list: [
      "The URLs you paste in",
      "Thumbnails you view or download",
      "Personal identifiers — name, email, IP address",
      "Cookies, session data, or browsing history",
    ],
  },
  {
    title: "How the tool works",
    body:
      "For YouTube links, extraction happens entirely in your browser — your device loads the image directly from img.youtube.com, and the link never leaves your machine. For TikTok, Instagram, Pinterest, and X, the URL is sent to our /api/social endpoint just long enough to locate the thumbnail and return it to you. That request isn't logged or stored — it exists for the length of the fetch and then it's gone.",
  },
  {
    title: "Third-party services",
    body:
      "We load fonts from Google Fonts, which may see your IP address when the font loads, governed by Google's own privacy policy. Beyond that, Thumbly runs no analytics, no ad trackers, and no social media pixels.",
  },
  {
    title: "Cookies",
    body: "Thumbly sets no cookies of any kind.",
  },
  {
    title: "Children's privacy",
    body:
      "Thumbly isn't directed at children under 13, and we don't knowingly collect information from minors.",
  },
];

export default function PrivacyPolicy() {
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
          Legal
        </p>
        <h1 className={`${spaceGrotesk.className} text-4xl sm:text-5xl font-bold tracking-tight mb-3`}>
          Privacy Policy
        </h1>
        <p className={`${chivoMono.className} text-xs text-[#8A8B85] mb-4`}>
          Last updated: July 2026
        </p>
        <p className="text-[#5B5C57] leading-relaxed mb-16">
          Thumbly is built to need as little from you as possible. This page explains
          exactly what that means in practice.
        </p>

        {/* ---------- Sections ---------- */}
        <div className="space-y-12">
          {SECTIONS.map((section, i) => (
            <div key={section.title} className="relative pl-9">
              <span
                className={`${chivoMono.className} absolute left-0 top-0.5 text-xs text-[#2F5EFF]`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <h2 className={`${spaceGrotesk.className} text-xl font-bold mb-3`}>
                {section.title}
              </h2>

              {section.body && (
                <p className="text-[#5B5C57] text-sm leading-relaxed">{section.body}</p>
              )}

              {section.list && (
                <ul className="space-y-2 mt-1">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[#5B5C57] text-sm leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2F5EFF] mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* ---------- Contact ---------- */}
        <div className="relative mt-16 bg-white rounded-2xl border border-[#14151A]/10 p-6">
          <p className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] mb-2`}>
            Contact
          </p>
          <p className="text-[#5B5C57] text-sm leading-relaxed">
            Questions about privacy? Reach us at{" "}
            <a
              href="mailto:privacy@thumbly.app"
              className="text-[#2F5EFF] font-medium hover:underline"
            >
              privacy@thumbly.app
            </a>
            
          </p>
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