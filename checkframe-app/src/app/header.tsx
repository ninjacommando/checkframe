"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrolled = () => {
      setScrolled(window.scrollY > 50);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking && Math.abs(window.scrollY - lastScrollY) > 10) {
        window.requestAnimationFrame(updateScrolled);
        ticking = true;
        lastScrollY = window.scrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.href = "/";
      }
    },
    [pathname]
  );

  const navItems = [
    { name: "Home", href: "/" },
    { name: "World", href: "/world" },
    { name: "Technology", href: "/technology" },
    { name: "Business", href: "/business" },
    { name: "Science", href: "/science" },
    { name: "Health", href: "/health" },
    { name: "Sports", href: "/sports" },
    { name: "Entertainment", href: "/entertainment" },
  ];

  return (
    <header
      className={`border-b border-gray-300 bg-white ${
        scrolled ? "sticky top-0 z-50 shadow-md" : ""
      }`}
    >
      {/* Top bar - hide when scrolled */}
      <div
        className={`max-w-7xl mx-auto px-4 py-2 transition-opacity duration-200 ${
          scrolled ? "opacity-0 hidden" : "opacity-100"
        }`}
      >
        <div className="flex justify-between items-center text-xs text-gray-600">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden hover:text-gray-900"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="font-semibold hidden sm:inline">Thursday, March 5, 2026</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-gray-900 hidden sm:inline">Help</a>
            <a href="#" className="hover:text-gray-900">Log In</a>
            <button className="bg-gray-900 text-white px-4 py-1 text-sm hover:bg-gray-800">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 transition-all duration-200">
        <div className="text-center py-4">
          <Link href="/" onClick={handleLogoClick}>
            <h1
              className={`font-serif font-bold text-gray-900 tracking-tight cursor-pointer transition-all duration-200 ${
                scrolled
                  ? "text-2xl sm:text-3xl py-1"
                  : "text-4xl sm:text-5xl md:text-6xl py-3"
              }`}
            >
              Digital Citizen
            </h1>
          </Link>
          <p
            className={`text-gray-500 italic transition-all duration-200 ${
              scrolled ? "text-xs hidden sm:block" : "text-xs sm:text-sm"
            }`}
          >
            All the News That&apos;s Fit to Click
          </p>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-200 bg-white">
          <ul className="py-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 border-b border-gray-100 last:border-0"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Desktop navigation */}
      <nav className="hidden md:block max-w-7xl mx-auto px-4 pb-3">
        <ul className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-sm">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="hover:text-gray-600 hover:underline">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
