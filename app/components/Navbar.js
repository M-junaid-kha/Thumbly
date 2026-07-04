"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Chivo_Mono, Space_Grotesk } from "next/font/google";

const chivoMono = Chivo_Mono({ subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["700"] });

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="max-w-3xl mx-auto">
        <nav
          className={`flex items-center justify-between gap-4 bg-[#EFEEE9] rounded-full border border-[#14151A]/8 transition-all duration-300 ${
            scrolled
              ? "shadow-[0_10px_30px_rgba(20,21,26,0.12)] px-3 py-2"
              : "shadow-[0_6px_20px_rgba(20,21,26,0.06)] px-4 py-2.5"
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={`${spaceGrotesk.className} text-lg font-bold tracking-tight text-[#14151A] flex items-center gap-1 pl-1`}
          >
            Thumbly
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5EFF] mb-3" />
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${chivoMono.className} block text-xs uppercase tracking-wide px-3.5 py-2 rounded-full transition-colors ${
                      active
                        ? "text-white bg-[#14151A]"
                        : "text-[#5B5C57] hover:text-[#14151A] hover:bg-[#14151A]/6"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/"
            className="hidden md:inline-flex bg-[#2F5EFF] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E46E0] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            Get Thumbnails
          </Link>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden relative w-9 h-9 flex flex-col items-center justify-center gap-1.25 shrink-0"
          >
            <span
              className={`block h-[1.5px] w-5 bg-[#14151A] transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[#14151A] transition-all duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[#14151A] transition-all duration-300 ${
                menuOpen ? "-rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </nav>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            menuOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <ul className="flex flex-col bg-[#EFEEE9] border border-[#14151A]/8 rounded-3xl shadow-[0_10px_30px_rgba(20,21,26,0.10)] px-5 pb-5 pt-2">
            {LINKS.map((link, i) => {
              const active = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className={`transition-all duration-300 ease-out ${
                    menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                  }`}
                  style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`${chivoMono.className} flex items-center gap-2.5 text-xs uppercase tracking-wide py-3.5 border-b border-[#14151A]/5 last:border-0 ${
                      active ? "text-[#14151A]" : "text-[#5B5C57]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        active ? "bg-[#2F5EFF]" : "bg-transparent"
                      }`}
                    />
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li
              className={`mt-4 transition-all duration-300 ease-out ${
                menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
              style={{ transitionDelay: menuOpen ? `${LINKS.length * 60}ms` : "0ms" }}
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block text-center bg-[#2F5EFF] text-white text-sm font-medium py-3 rounded-full hover:bg-[#1E46E0] transition-colors"
              >
                Get Thumbnails
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}