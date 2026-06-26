'use client';

import React from 'react';

export default function CTASection() {
  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-r from-[#0a192f] to-[#1e3a5f] py-20 md:py-28">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-600/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Dots Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="cta-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-dots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
          Ready to Build Your Online Presence?
        </h2>

        {/* Supporting Text */}
        <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Let&apos;s create a website that helps your business build trust and
          attract more customers.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#0a192f] font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg shadow-black/20 min-w-[180px]"
          >
            Contact Me
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-300 min-w-[180px]"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
}
