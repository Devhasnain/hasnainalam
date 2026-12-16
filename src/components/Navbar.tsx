"use client";

import { navLinks } from "@/constants/routes";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  className?: string;
};

const Navbar = ({ className }: Props) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        // Ignore tiny movements (trackpad jitter)
        if (Math.abs(delta) > 8) {
          if (currentY <= 0) {
            setVisible(true); // always show at the very top
          } else if (delta > 0 && currentY > 80) {
            setVisible(false); // scrolling down
            setMobileMenuOpen(false); // close mobile menu when hiding
          } else if (delta < 0) {
            setVisible(true); // scrolling up
          }
          lastScrollY.current = currentY;
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${className}`}>
      <nav
        className={`fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-100 transition-transform duration-300 ease-in-out ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5">
            <div className="flex flex-row items-center gap-8 md:gap-12">
            {/* Logo Image */}
            <div className="shrink-0 flex items-center">
              <Link
                href="/"
                className="transition-opacity hover:opacity-90 block"
              >
                <Image
                  src="/Hasnain Alam Gradient Monogram Logo name.png"
                  alt="Hasnain Alam Professional Logo Design"
                  title="Hasnain Alam Logo Image"
                  className="object-contain"
                  height={200}
                  width={200}
                  loading="eager"
                  fetchPriority="high"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-500 transition-all duration-200 hover:text-blue-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            </div>


            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/contact"
                className="relative px-5 py-3 bg-blue-500 hover:bg-blue-600 inline-flex items-center justify-center
                text-xs font-semibold text-white"
              >
                  Contact Me
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-400 hover:bg-gray-50 focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100">
              <Link 
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-3.5 font-semibold text-sm bg-blue-500 hover:bg-blue-600 transition-colors text-white"
              >
                Contact Me
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;