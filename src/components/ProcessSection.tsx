'use client';

import React, { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: 1,
    title: 'Discussion & Requirements',
    description: 'Understanding your business goals and requirements',
  },
  {
    number: 2,
    title: 'Design & Planning',
    description: 'Creating wireframes and design concepts',
  },
  {
    number: 3,
    title: 'Development',
    description: 'Building your website with clean, modern code',
  },
  {
    number: 4,
    title: 'Testing & Launch',
    description: 'Thorough testing and smooth deployment',
  },
  {
    number: 5,
    title: 'Support & Improvements',
    description: 'Ongoing support and continuous improvements',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#2563eb] mb-2">
            How I Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f]">
            My Process
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-[#2563eb]" />
        </div>

        {/* Desktop Timeline (horizontal) */}
        <div className="hidden lg:block">
          <div className="relative flex items-start justify-between">
            {/* Connecting Line */}
            <div className="absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#2563eb] z-0" />

            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative z-10 flex flex-col items-center text-center w-1/5"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`,
                }}
              >
                {/* Number Circle */}
                <div className="w-14 h-14 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-200 mb-5 ring-4 ring-white">
                  {step.number}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-[#0a192f] text-base mb-2 px-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed px-2 max-w-[200px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Timeline (vertical) */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical Connecting Line */}
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2563eb] via-[#3b82f6] to-[#2563eb]" />

            <div className="space-y-10">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex items-start gap-6"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`,
                  }}
                >
                  {/* Number Circle */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-200 shrink-0 ring-4 ring-white">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <h3 className="font-semibold text-[#0a192f] text-lg mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
