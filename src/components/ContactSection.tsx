'use client';

import React, { useState, FormEvent } from 'react';

interface FormData {
  name: string;
  phone: string;
  businessName: string;
  email: string;
  projectDetails: string;
}

const initialFormData: FormData = {
  name: '',
  phone: '',
  businessName: '',
  email: '',
  projectDetails: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const isFieldInvalid = (field: keyof FormData) => {
    if (!touched[field]) return false;
    if (field === 'email') {
      return !formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    }
    return !formData[field].trim();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched: Partial<Record<keyof FormData, boolean>> = {};
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    // Basic validation
    const hasErrors = (Object.keys(formData) as Array<keyof FormData>).some(
      (key) => {
        if (key === 'businessName') return false; // optional
        if (key === 'email') return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
        return !formData[key].trim();
      }
    );

    if (!hasErrors) {
      setLoading(true);
      setErrorMsg('');

      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
        process.env.WEB3FORMS_ACCESS_KEY ||
        '';
      const isDemoMode = !accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE';

      if (isDemoMode) {
        setTimeout(() => {
          setSubmitted(true);
          setFormData(initialFormData);
          setTouched({});
          setLoading(false);
        }, 1500);
        return;
      }

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            businessName: formData.businessName,
            message: formData.projectDetails,
            subject: 'New Contact Form Lead - WebMedia',
          }),
        });

        const data = await response.json();
        if (data.success) {
          setSubmitted(true);
          setFormData(initialFormData);
          setTouched({});
        } else {
          setErrorMsg(data.message || 'Submission failed. Please check your Web3Forms access key.');
        }
      } catch {
        setErrorMsg('Network error. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <section id="contact" className="bg-[#f8fafc] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#2563eb] mb-2">
            Let&apos;s Discuss Your Project
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f]">
            Get In Touch
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-[#2563eb]" />
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="flex flex-col justify-center reveal reveal-delay-1">
            <h3 className="text-2xl font-bold text-[#0a192f] mb-2">
              Let&apos;s work together
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Have a project in mind? I&apos;d love to hear about it. Fill out the
              form or reach out through any of the channels below.
            </p>

            <div className="space-y-5">
              {/* Agency Name */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#2563eb] shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Agency</p>
                  <p className="font-semibold text-[#0a192f]">WebMedia</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#2563eb] shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold text-[#0a192f]">8667722330</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#2563eb] shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold text-[#0a192f]">webmediawebsite@gmail.com</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#2563eb] shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-[#0a192f]">Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-10">
              <p className="text-sm font-semibold text-[#0a192f] mb-4">
                Follow Me
              </p>
              <div className="flex gap-3">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/profile.php?id=61586539982545"
                  className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] transition-all duration-300 shadow-sm"
                  aria-label="Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V4.548c0-.926.258-1.56 1.587-1.56h1.697V.129A22.86 22.86 0 0 0 14.201 0c-2.444 0-4.122 1.491-4.122 4.231v2.361H7.332v3.209h2.747v8.196h3.318Z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/mukesh2776"
                  className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0a192f] hover:text-white hover:border-[#0a192f] transition-all duration-300 shadow-sm"
                  aria-label="GitHub"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 reveal reveal-delay-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0a192f] mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-600 mb-6">
                  Thank you for reaching out. I&apos;ll get back to you soon!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#2563eb] text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      className={`w-full rounded-lg border p-3 transition-all duration-200 outline-none ${
                        isFieldInvalid('name')
                          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                      }`}
                    />
                    {isFieldInvalid('name') && (
                      <p className="text-red-500 text-xs mt-1">Name is required</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your phone number"
                      className={`w-full rounded-lg border p-3 transition-all duration-200 outline-none ${
                        isFieldInvalid('phone')
                          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                      }`}
                    />
                    {isFieldInvalid('phone') && (
                      <p className="text-red-500 text-xs mt-1">Phone number is required</p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="Your business name (optional)"
                      className="w-full rounded-lg border border-gray-300 p-3 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="your@email.com"
                      className={`w-full rounded-lg border p-3 transition-all duration-200 outline-none ${
                        isFieldInvalid('email')
                          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                      }`}
                    />
                    {isFieldInvalid('email') && (
                      <p className="text-red-500 text-xs mt-1">
                        Please enter a valid email address
                      </p>
                    )}
                  </div>

                  {/* Project Details */}
                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Project Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      value={formData.projectDetails}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell me about your project..."
                      rows={4}
                      className={`w-full rounded-lg border p-3 transition-all duration-200 outline-none resize-none ${
                        isFieldInvalid('projectDetails')
                          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                      }`}
                    />
                    {isFieldInvalid('projectDetails') && (
                      <p className="text-red-500 text-xs mt-1">
                        Project details are required
                      </p>
                    )}
                  </div>

                  {/* Error Message */}
                  {errorMsg && (
                    <div className="rounded-lg bg-red-50 p-3 border border-red-150 text-red-600 text-sm">
                      {errorMsg}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#2563eb] text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg mt-2 flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center mt-2">
                    💡 Replace the placeholder key in code with your free key from{' '}
                    <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-500">
                      web3forms.com
                    </a>{' '}
                    to receive emails.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
