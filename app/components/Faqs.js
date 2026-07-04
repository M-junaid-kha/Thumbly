"use client";
import { useState } from "react";
import { Chivo_Mono, Space_Grotesk } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["700"] });

const FAQ_ITEMS = [
  {
    q: "Which platforms does Thumbly support?",
    a: "YouTube, TikTok, Instagram, Pinterest, and X. Paste any link from these and Thumbly finds the thumbnail.",
  },
  {
    q: "How high-resolution are the downloads?",
    a: "Thumbly always pulls the highest-resolution version available — maxresdefault for YouTube, and the native source image for every other platform.",
  },
  {
    q: "Do I need to log in or install anything?",
    a: "No. Paste a link and download. There's no account, no extension, and no app to install.",
  },
  {
    q: "Is there a limit on how many I can download?",
    a: "No. Fetch as many thumbnails as you need, one link at a time.",
  },
  {
    q: "Does Thumbly store my links or images?",
    a: "No. Links are processed on the fly to locate the thumbnail — nothing is saved on our end.",
  },
];

export default function Faqs() {
  const [open, setOpen] = useState(0);

  return (
    <div>
      <p className={`${chivoMono.className} text-xs tracking-[0.3em] uppercase text-[#8A8B85] text-center mb-3`}>
        FAQs
      </p>
      <h3 className={`${spaceGrotesk.className} text-3xl font-bold text-center mb-10 text-[#14151A]`}>
        Good to know
      </h3>

      <div className="max-w-2xl mx-auto divide-y divide-[#14151A]/10 border-t border-b border-[#14151A]/10">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center gap-4 py-5 text-left"
              >
                <span className={`${chivoMono.className} text-xs text-[#8A8B85]`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-medium text-[#14151A]">{item.q}</span>
                <span
                  className={`text-[#2F5EFF] text-xl leading-none transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className={`grid transition-all duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-[#5B5C57] text-sm leading-relaxed pb-5 pl-9 pr-6">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}