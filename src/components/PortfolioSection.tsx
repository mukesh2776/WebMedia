'use client';

import Image from 'next/image';

interface ConceptProject {
  title: string;
  image: string;
  description: string;
}

const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    title: 'Elite Dental Care',
    image: '/elite-dental-care.png',
    description:
      'Modern dental clinic website with appointment booking and service showcase.',
  },
  {
    title: 'Smart Business Solutions',
    image: '/smart-business.png',
    description:
      'Corporate business website focused on lead generation and brand credibility.',
  },
];

const FEATURED_BADGES = ['Mobile Responsive', 'Fast Loading', 'Professional Design'];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-[#f8fafc] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-14 text-center reveal">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a192f] md:text-4xl">
            Portfolio
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#2563eb]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            My Recent Work
          </p>
        </div>

        {/* Featured project card */}
        <div className="group mb-12 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl reveal reveal-delay-1">
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative overflow-hidden">
              <Image
                src="/kanaas-derma-clinic.png"
                alt="Kanaas Derma Clinic"
                width={600}
                height={400}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-8 lg:p-10">
              <span className="mb-3 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb]">
                Featured Project
              </span>

              <h3 className="mb-3 text-2xl font-bold text-[#0a192f] lg:text-3xl">
                Kanaas Derma Clinic
              </h3>

              <p className="mb-6 leading-relaxed text-gray-600">
                A professional clinic website developed to enhance the
                clinic&apos;s online presence, improve patient trust, and provide
                easy access to information and appointment inquiries.
              </p>

              {/* Feature badges */}
              <div className="mb-6 flex flex-wrap gap-2">
                {FEATURED_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="http://www.kanaasdermaclinic.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Visit Live Website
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
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Concept project cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {CONCEPT_PROJECTS.map((project, index) => (
            <div
              key={project.title}
              className={`group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl reveal reveal-delay-${(index % 2) + 1}`}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="mb-2 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
                  Concept Project
                </span>

                <h3 className="mb-2 text-xl font-bold text-[#0a192f]">
                  {project.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
