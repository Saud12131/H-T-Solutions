"use client"
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener to change background opacity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why H&T', href: '#why-us' },
    { name: 'Contact', href: '#cta' },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-300 ${
        scrolled 
        ? 'bg-white/80 backdrop-blur-lg border-b border-slate-100 py-3' 
        : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-sm group-hover:rotate-12 transition-transform">
            H&T
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Health<span className="text-blue-600">Tech</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <a 
            href="tel:9270165215" 
            className="hidden lg:block text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
          >
            +91 92701 65215
          </a>
          <Link href={"https://wa.me/919270165215?text=Hi, I'm interested in a digital audit for my clinic"} className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-slate-200 hover:bg-blue-600 hover:shadow-blue-100 transition-all active:scale-95">
            Book Audit
          </Link>
        </div>

      </div>
    </nav>
  );
}