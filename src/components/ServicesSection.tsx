'use client';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const MonitorIcon = () => (
  <svg
    className="h-8 w-8 text-[#2563eb]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z"
    />
  </svg>
);

const MedicalIcon = () => (
  <svg
    className="h-8 w-8 text-[#2563eb]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const RefreshIcon = () => (
  <svg
    className="h-8 w-8 text-[#2563eb]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
    />
  </svg>
);

const RocketIcon = () => (
  <svg
    className="h-8 w-8 text-[#2563eb]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
    />
  </svg>
);

const SearchIcon = () => (
  <svg
    className="h-8 w-8 text-[#2563eb]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
    />
  </svg>
);

const SERVICES: Service[] = [
  {
    title: 'Business Website Development',
    description:
      'Professional websites designed to showcase your business and generate inquiries.',
    icon: <MonitorIcon />,
  },
  {
    title: 'Clinic & Healthcare Websites',
    description:
      'Modern websites for doctors, clinics, and healthcare professionals.',
    icon: <MedicalIcon />,
  },
  {
    title: 'Website Redesign',
    description:
      'Transform outdated websites into modern, mobile-friendly experiences.',
    icon: <RefreshIcon />,
  },
  {
    title: 'Landing Pages',
    description:
      'High-converting landing pages for marketing campaigns.',
    icon: <RocketIcon />,
  },
  {
    title: 'Basic SEO Setup',
    description:
      'On-page SEO setup to improve online visibility.',
    icon: <SearchIcon />,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-14 text-center reveal">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a192f] md:text-4xl">
            Services
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#2563eb]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            What I Can Do For Your Business
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className={`group rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl reveal reveal-delay-${(index % 3) + 1}`}
            >
              {/* Icon container */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-300 group-hover:bg-blue-100">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold text-[#0a192f]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="leading-relaxed text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
