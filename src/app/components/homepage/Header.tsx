"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Бидний тухай", href: "/about" },
    { name: "Бүтээгдэхүүн", href: "/products" },
    { name: "Дуудлага/Худалдаа", href: "/auction" },
    { name: "Алтан хуримтлал ", href: "/gold" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled
          ? "bg-gradient-to-r from-white/98 via-amber-50/95 to-yellow-50/95 backdrop-blur-2xl shadow-2xl border-b border-amber-300/60"
          : "bg-gradient-to-r from-amber-900/15 via-orange-800/10 to-yellow-900/15 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-all duration-500"></div>

              {/* Logo Image */}
              <div className="relative h-14 w-24  overflow-hidden transition-all duration-500">
                <Image
                  src="/img/logo.webp"
                  alt="Их Хаадын Чулуу Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                <Link
                  href={item.href}
                  className={`text-lg font-semibold transition-all duration-300 hover:text-yellow-600 relative ${
                    isScrolled ? "text-gray-800" : "text-white drop-shadow-md"
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-600 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 group"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-0.5 bg-amber-600" : ""
              } ${isScrolled ? "bg-gray-800" : "bg-white"}`}
            ></span>
            <span
              className={`block w-6 h-0.5 transition-all duration-300 mt-1.5 ${
                isMobileMenuOpen ? "opacity-0" : ""
              } ${isScrolled ? "bg-gray-800" : "bg-white"}`}
            ></span>
            <span
              className={`block w-6 h-0.5 transition-all duration-300 mt-1.5 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2 bg-amber-600" : ""
              } ${isScrolled ? "bg-gray-800" : "bg-white"}`}
            ></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isMobileMenuOpen ? "max-h-96 pb-6" : "max-h-0"
          }`}
        >
          <nav className="pt-4 space-y-2 bg-white/95 backdrop-blur-md rounded-lg mt-4 border border-amber-200/50 shadow-xl">
            {navItems.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-lg font-medium text-gray-800 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-all duration-200 mx-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        @keyframes sparkle {
          0%,
          100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
        @keyframes glow {
          0%,
          100% {
            box-shadow: 0 0 5px rgba(251, 191, 36, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.6),
              0 0 30px rgba(251, 191, 36, 0.4);
          }
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
};

export default Header;
