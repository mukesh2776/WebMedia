'use client';

const SKILLS = [
  'Next.js',
  'React.js',
  'JavaScript',
  'HTML & CSS',
  'Tailwind CSS',
  'Supabase',
  'Responsive Web Design',
  'SEO Fundamentals',
  'Website Performance Optimization',
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#f8fafc] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a192f] md:text-4xl">
            About WebMedia
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#2563eb]" />
        </div>

        {/* Bio */}
        <div className="mx-auto mb-14 max-w-3xl space-y-6 text-center md:text-left reveal">
          <p className="text-lg leading-relaxed text-gray-700">
            At <strong>WebMedia</strong>, we are passionate about helping local businesses, 
            clinics, and service-based businesses grow online. We design and build 
            professional, high-performing websites that build immediate customer trust, 
            improve search rankings, and attract more inquiries.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            We believe that a website shouldn&apos;t just be a digital business card. 
            It should be a powerful customer generation asset. That&apos;s why our focus is 
            always on speed, mobile responsiveness, professional UX/UI, and conversion 
            best practices.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mx-auto mb-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 reveal reveal-delay-1">
          <div className="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-[#2563eb]">100%</p>
            <p className="text-xs font-semibold text-[#0a192f] uppercase tracking-wider mt-1">Responsive</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-[#2563eb]">90+</p>
            <p className="text-xs font-semibold text-[#0a192f] uppercase tracking-wider mt-1">Speed Score</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-[#2563eb]">SEO</p>
            <p className="text-xs font-semibold text-[#0a192f] uppercase tracking-wider mt-1">Friendly</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-[#2563eb]">24/7</p>
            <p className="text-xs font-semibold text-[#0a192f] uppercase tracking-wider mt-1">Support Ready</p>
          </div>
        </div>

        {/* Skills heading */}
        <div className="mb-8 text-center reveal reveal-delay-1">
          <h3 className="text-xl font-semibold text-[#0a192f]">
            Core Services &amp; Tech Stack
          </h3>
        </div>

        {/* Skills grid */}
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 reveal reveal-delay-2">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="cursor-default rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-[#0a192f] shadow-sm transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
