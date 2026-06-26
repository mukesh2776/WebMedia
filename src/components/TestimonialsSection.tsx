'use client';

import React from 'react';

const testimonials = [
  {
    quote:
      'WebMedia created an amazing website for our clinic. The design is professional and our patients find it very easy to navigate. Highly recommended!',
    name: 'Dr. Priya S.',
    role: 'Healthcare Professional',
    initial: 'P',
    color: 'bg-blue-500',
  },
  {
    quote:
      "Our business website looks incredible! We've received so many compliments and our online inquiries have increased significantly.",
    name: 'Rajesh K.',
    role: 'Business Owner',
    initial: 'R',
    color: 'bg-emerald-500',
  },
  {
    quote:
      'Very professional work and great communication throughout the project. The website was delivered on time and exceeded our expectations.',
    name: 'Anitha M.',
    role: 'Service Provider',
    initial: 'A',
    color: 'bg-violet-500',
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-5 h-5 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#f8fafc] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#2563eb] mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f]">
            What Clients Say
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-[#2563eb]" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 reveal reveal-delay-${(index % 3) + 1}`}
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-4 right-6 text-6xl font-serif text-blue-100 leading-none select-none pointer-events-none">
                &ldquo;
              </div>

              {/* Stars */}
              <StarRating />

              {/* Quote */}
              <p className="italic text-gray-700 leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-gray-200 mb-6" />

              {/* Author Info */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className={`${testimonial.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0`}
                >
                  {testimonial.initial}
                </div>

                <div>
                  <p className="font-semibold text-[#0a192f]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
