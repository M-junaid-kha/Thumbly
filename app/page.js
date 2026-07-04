"use client";
import { extractVideoId, getThumbnailUrls } from "@/lib/youtube";
import { useState } from "react";
import Faqs from "../app/components/Faqs";

import { Chivo_Mono, Space_Grotesk, Inter } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
});
const inter = Inter({ subsets: ["latin"] });

const PLATFORMS = [
  { name: "YouTube", dot: "#FF0033" },
  { name: "TikTok", dot: "#00F2EA" },
  { name: "Instagram", dot: "#E1306C" },
  { name: "Pinterest", dot: "#E60023" },
  { name: "X", dot: "#14151A" },
  { name: "Facebook", dot: "#00F2EA" },
];

// Signature viewfinder-corner motif — purely decorative, wraps any container
function FrameCorners({ className = "" }) {
  const corner = "absolute w-3.5 h-3.5 border-[#2F5EFF]";
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      <span
        className={`${corner} -top-1.5 -left-1.5 border-t-2 border-l-2 rounded-tl-sm`}
      />
      <span
        className={`${corner} -top-1.5 -right-1.5 border-t-2 border-r-2 rounded-tr-sm`}
      />
      <span
        className={`${corner} -bottom-1.5 -left-1.5 border-b-2 border-l-2 rounded-bl-sm`}
      />
      <span
        className={`${corner} -bottom-1.5 -right-1.5 border-b-2 border-r-2 rounded-br-sm`}
      />
    </div>
  );
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [thumbnails, setThumbnails] = useState([]);
  const [error, setError] = useState("");

  async function getThumbnails() {
    setError("");
    setThumbnails([]);

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      // =========================
      // YouTube (No API Needed)
      // =========================
      if (url.includes("youtube.com") || url.includes("youtu.be")) {
        const videoId = extractVideoId(url);

        if (!videoId) {
          setError("Please enter a valid YouTube URL.");
          return;
        }

        setThumbnails(getThumbnailUrls(videoId));
        return;
      }

      // =========================
      // All Other Platforms
      // (Instagram, TikTok, Facebook, Pinterest, X, Threads...)
      // =========================
      const res = await fetch("/api/social", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to fetch thumbnail.");
        return;
      }

      if (!data.thumbnails || data.thumbnails.length === 0) {
        setError("No thumbnail found.");
        return;
      }

      setThumbnails(data.thumbnails);
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <main
      className={`min-h-screen bg-[#cad2c5] text-[#14151A] px-6 py-16 sm:py-24 ${inter.className}`}
    >
      <div className="max-w-3xl mx-auto">
        {/* ---------- Hero ---------- */}
        <p
          className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] text-center mb-4`}
        >
          Frame Extractor
        </p>
        <h1
          className={`${spaceGrotesk.className} text-6xl sm:text-7xl font-bold tracking-tight text-center mb-4`}
        >
          Thumbly
        </h1>
        <p className="text-center text-[#5B5C57] max-w-md mx-auto mb-10">
          Pull the highest-resolution thumbnail off any YouTube, TikTok,
          Instagram, Pinterest, or X link — no login, no install.
        </p>

        {/* Platform badges (decorative) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {PLATFORMS.map((p) => (
            <span
              key={p.name}
              className={`${chivoMono.className} flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-[#5B5C57] bg-white border border-[#14151A]/10 rounded-full px-3 py-1.5`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: p.dot }}
              />
              {p.name}
            </span>
          ))}
        </div>

        {/* ---------- Input ---------- */}
        <div className="relative mb-3">
          <FrameCorners />
          <div className="flex flex-col sm:flex-row gap-2 bg-white rounded-2xl p-2 border border-[#14151A]/10 shadow-sm shadow-black/3">
            <input
              type="text"
              placeholder="Paste a video, post, or pin URL..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={`${chivoMono.className} flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[#8A8B85]`}
            />

            <button
              onClick={getThumbnails}
              className="bg-[#2F5EFF] text-white font-medium px-6 py-3 rounded-xl hover:bg-[#1E46E0] active:scale-[0.98] transition-all"
            >
              Get Thumbnails
            </button>
          </div>
        </div>

        {error && (
          <p
            className={`${chivoMono.className} text-[#E63946] text-sm text-center mt-4`}
          >
            {error}
          </p>
        )}

        {/* ---------- Results ---------- */}
        {thumbnails.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {thumbnails.map((thumb, i) => (
              <div key={thumb.name} className="group relative">
                <FrameCorners className="opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="bg-white rounded-2xl border border-[#14151A]/10 overflow-hidden">
                  <div className="relative">
                    <img
                      src={thumb.url}
                      alt={thumb.name}
                      className="w-full aspect-video object-cover"
                    />
                    <span
                      className={`${chivoMono.className} absolute top-2 left-2 text-[10px] bg-[#14151A]/80 text-white px-2 py-1 rounded-md tracking-wide`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="p-4">
                    <h2
                      className={`${spaceGrotesk.className} font-bold text-lg`}
                    >
                      {thumb.name}
                    </h2>
                    <p
                      className={`${chivoMono.className} text-[#8A8B85] text-xs mb-4`}
                    >
                      {thumb.size}
                    </p>

                    <a
                      href={thumb.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-[#2F5EFF] text-white text-center font-medium py-2.5 rounded-xl hover:bg-[#1E46E0] transition-colors"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ---------- How to use ---------- */}
        <section className="mt-28">
          <p
            className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] text-center mb-3`}
          >
            How it works
          </p>
          <h3
            className={`${spaceGrotesk.className} text-3xl font-bold text-center mb-12`}
          >
            Three steps, no friction
          </h3>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Copy the link",
                body: "Grab the video, post, or pin URL from the platform's share menu.",
              },
              {
                step: "02",
                title: "Paste and fetch",
                body: "Drop it into Thumbly and hit Get Thumbnails.",
              },
              {
                step: "03",
                title: "Download",
                body: "Pick the resolution you need and save it straight to your device.",
              },
            ].map((s) => (
              <div key={s.step}>
                <span
                  className={`${chivoMono.className} text-[#2F5EFF] text-sm`}
                >
                  {s.step}
                </span>
                <h4
                  className={`${spaceGrotesk.className} text-xl font-bold mt-2 mb-2`}
                >
                  {s.title}
                </h4>
                <p className="text-[#5B5C57] text-sm leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- FAQs ---------- */}
        <section className="mt-28">
          <Faqs />
        </section>


        {/* ---------- Footer ---------- */}
        <footer className="mt-28 pt-8 border-t border-[#14151A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className={`${spaceGrotesk.className} font-bold`}>Thumbly</p>
            <p className={`${chivoMono.className} text-xs text-[#8A8B85]`}>
              High-res thumbnails, one paste away.
            </p>
          </div>
          <p className={`${chivoMono.className} text-xs text-[#8A8B85]`}>
            © 2026 Thumbly — YouTube · TikTok · Instagram · Pinterest · X
          </p>
        </footer>
      </div>
    </main>
  );
}
