import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { CodingNinjasLogo, Code360Logo } from './BrandLogo';
import {
  FOOTER_LINKS,
  IMPORTANT_LINKS_PRO,
  IMPORTANT_LINKS_COLLEGE,
} from '../data/codingNinjasData';

export default function Footer({ onOpenCourseByTitle }) {
  return (
    <footer
      id="footer"
      className="relative bg-black pt-16 pb-0 border-t border-[#1c1c20] overflow-hidden"
    >
      <div className="max-w-[980px] mx-auto px-4 md:px-6 space-y-12">
        {/* Top Multi-Column Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand, Contact Us & Offerings */}
          <div className="md:col-span-5 space-y-8">
            <CodingNinjasLogo />

            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-white">Contact us</h3>
              <ul className="space-y-3 text-sm text-[#adadae]">
                <li>
                  <a
                    href="tel:18001233598"
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-white/60 shrink-0" />
                    <span>1800-123-3598</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@codingninjas.com"
                    className="inline-flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-white/60 shrink-0" />
                    <span>contact@codingninjas.com</span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white/60 shrink-0 mt-0.5" />
                  <span>
                    Tower-C Unitech Cyber Park, Sector 39, Gurugram, Haryana
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-white">
                Our offerings
              </h3>
              <div className="flex flex-col items-start gap-4">
                <a
                  href="#explore-course-section"
                  className="hover:opacity-90 transition-opacity"
                >
                  <CodingNinjasLogo subtitle="/job-bootcamp" />
                </a>
                <a
                  href="#explore-course-section"
                  className="hover:opacity-90 transition-opacity"
                >
                  <Code360Logo />
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-white">
                Coding Ninjas
              </h3>
              <ul className="space-y-2.5 text-sm text-[#adadae]">
                {FOOTER_LINKS.company.map((item) => (
                  <li key={item}>
                    <a
                      href="#footer"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-white">Products</h3>
              <ul className="space-y-2.5 text-sm text-[#adadae]">
                {FOOTER_LINKS.products.map((item) => (
                  <li key={item}>
                    <a
                      href="#explore-course-section"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-white">Community</h3>
              <ul className="space-y-2.5 text-sm text-[#adadae]">
                {FOOTER_LINKS.community.map((item) => (
                  <li key={item}>
                    <a
                      href="#tenx-club"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright + Social Row */}
        <div className="border-t border-[#1e1e24] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#838485]">
            Copyright © Sunrise Mentors Pvt. Ltd.
          </p>

          <div className="flex items-center gap-3">
            {[
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/coding.ninjas/',
                short: 'IG',
              },
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/codingninjas',
                short: 'f',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/coding-ninjas-india/',
                short: 'in',
              },
              {
                label: 'YouTube',
                href: 'https://www.youtube.com/c/CodingNinjasIndia',
                short: '▶',
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-[#16161a] border border-[#2a2a30] hover:border-[#fa7328] flex items-center justify-center text-xs font-extrabold text-white/80 hover:text-white transition-colors"
              >
                {social.short}
              </a>
            ))}
          </div>
        </div>

        {/* Important Links SEO Course Directory */}
        <div className="border-t border-[#1e1e24] pt-8 space-y-6">
          <h3 className="text-sm font-extrabold text-white">Important Links</h3>

          <div className="space-y-4 text-xs text-[#9ca3af] leading-relaxed">
            <div>
              <div className="font-bold text-white/85 mb-2">
                For working professionals
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {IMPORTANT_LINKS_PRO.map((link, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onOpenCourseByTitle(link.title)}
                    className="text-left hover:text-white underline decoration-white/20 underline-offset-4 transition-colors cursor-pointer"
                  >
                    {link.category}: {link.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-bold text-white/85 mb-2">
                For College Students
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {IMPORTANT_LINKS_COLLEGE.map((link, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onOpenCourseByTitle(link.title)}
                    className="text-left hover:text-white underline decoration-white/20 underline-offset-4 transition-colors cursor-pointer"
                  >
                    {link.category}: {link.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Badges Row */}
        <div className="border-t border-[#1e1e24] pt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#9ca3af]">
            We accept payments using:
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            {['VISA', 'PayPal', 'UPI', 'No Cost EMI'].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1.5 rounded-md bg-white text-[#111827] text-[11px] font-extrabold tracking-tight"
              >
                {badge}
              </span>
            ))}

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2563eb] text-white text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% safe &amp; secure payment</span>
            </span>

            <span className="px-3 py-1.5 rounded-md bg-[#0f172a] border border-[#3b82f6]/40 text-[#60a5fa] text-[11px] font-extrabold">
              Razorpay
            </span>
          </div>
        </div>
      </div>

      {/* Giant Subtle Bottom Watermark */}
      <div
        aria-hidden="true"
        className="mt-12 select-none text-center font-black tracking-tighter text-[56px] sm:text-[96px] md:text-[136px] leading-none text-white/[0.05] pb-2"
      >
        Coding Ninjas
      </div>
    </footer>
  );
}
