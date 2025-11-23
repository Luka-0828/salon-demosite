"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#111111]/90 backdrop-blur-md border-b border-[#2A2927]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <a href="/" className="font-playfair text-2xl tracking-wide text-[#EDE0C6]">
  Salon Luxe
</a>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8 text-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative font-playfair text-lg tracking-wide text-[#E5E5E5] hover:text-[#C9A86A] transition-colors duration-300"
            >
              {link.name}

              {/* Hover underline */}
              <span className="
                absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C9A86A]
                transition-all duration-300
                group-hover:w-full
              "></span>
            </a>
          ))}
        </nav>

        {/* HAMBURGER BUTTON */}
        <button
          className="md:hidden text-[#C9A86A] text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "≡"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#111111] border-t border-[#2A2927] px-6 py-4 space-y-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                block
                font-playfair
                text-xl
                tracking-wide
                !text-[#E5E5E5]
                border-b border-[#2A2927] pb-2
                hover:text-[#C9A86A]
                transition-colors duration-300
              "
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}