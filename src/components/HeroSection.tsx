'use client';

import Image from 'next/image';

export default function HeroSection() {
  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-white via-white to-[#f0f4ff] pt-16"
    >
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-orb absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100 opacity-60 mix-blend-multiply blur-3xl" />
        <div
          className="animate-orb absolute top-1/3 right-12 h-80 w-80 rounded-full bg-blue-200 opacity-40 mix-blend-multiply blur-3xl"
          style={{ animationDelay: '5s' }}
        />
        <div
          className="animate-orb absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-indigo-100 opacity-50 mix-blend-multiply blur-3xl"
          style={{ animationDelay: '10s' }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Text content */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <span className="inline-flex w-fit self-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#2563eb] uppercase lg:self-start">
            Web Design &amp; Development
          </span>

          <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-[#0a192f] md:text-5xl lg:text-6xl">
            Professional Websites That Help Businesses{' '}
            <span className="text-[#2563eb]">Build Trust</span> &amp;{' '}
            <span className="text-[#2563eb]">Grow Online</span>
          </h1>

          <p className="mx-auto max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0">
            I help local businesses, clinics, and service providers establish a
            strong online presence with modern, fast, and conversion-focused
            websites.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="#portfolio"
              onClick={(e) => handleClick(e, '#portfolio')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/30"
            >
              View My Work
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, '#contact')}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#2563eb] px-7 py-3.5 text-sm font-semibold text-[#2563eb] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Get Free Consultation
            </a>
          </div>
        </div>

        {/* Mockup image */}
        <div className="flex justify-center lg:justify-end">
          <div className="animate-float relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-100 to-indigo-100 opacity-50 blur-2xl" />
            <Image
              src="/hero-mockup.png"
              alt="Website Mockup"
              width={600}
              height={500}
              priority
              className="relative z-10 h-auto w-full max-w-md rounded-2xl drop-shadow-2xl lg:max-w-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

