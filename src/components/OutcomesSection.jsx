import React from 'react';
import {
  Briefcase,
  FileText,
  Award,
  Layers,
  Video,
  Compass,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { HIRING_PARTNERS } from '../data/codingNinjasData';
import { CompanyWordmark } from './BrandLogo';

const PILL_BADGES = [
  { label: 'Industry-Recognized Certification', icon: Award },
  { label: 'Real-World Projects', icon: Layers },
  { label: 'Live Mentorship', icon: Video },
  { label: 'Career Support', icon: Compass },
];

export default function OutcomesSection({ onOpenJobs }) {
  return (
    <section className="bg-black py-16 md:py-24 border-t border-[#141416]">
      <div className="max-w-[980px] mx-auto px-4 md:px-6 space-y-12">
        <h2 className="text-center text-[28px] md:text-[34px] font-extrabold text-white tracking-tight">
          9+ years of transforming careers
        </h2>

        {/* 2x4 Hiring Partners Grid with Hairline Dividers (matching step_32.png) */}
        <div className="rounded-2xl bg-[#070708] border border-[#1a1a1d] overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-[#1f1f24]">
            {HIRING_PARTNERS.slice(0, 4).map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className={`h-24 flex items-center justify-center p-4 ${
                  idx < 3 ? 'sm:border-r border-[#1f1f24]' : ''
                } ${idx % 2 === 0 ? 'border-r sm:border-r border-[#1f1f24]' : ''}`}
              >
                <CompanyWordmark style={partner.style} />
              </div>
            ))}
          </div>
          <div className="border-t border-[#1f1f24] grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-[#1f1f24]">
            {HIRING_PARTNERS.slice(4, 8).map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className={`h-24 flex items-center justify-center p-4 ${
                  idx < 3 ? 'sm:border-r border-[#1f1f24]' : ''
                } ${idx % 2 === 0 ? 'border-r sm:border-r border-[#1f1f24]' : ''}`}
              >
                <CompanyWordmark style={partner.style} />
              </div>
            ))}
          </div>
        </div>

        {/* 5000+ Students Placed in MAANG Visual */}
        <div className="rounded-2xl bg-[#0d0d10] border border-[#242429] p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#fa7328]">
                Placement Outcomes
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                5000+ students placed in MAANG companies
              </h3>
              <p className="text-sm text-[#adadae] max-w-[460px]">
                Consistent hiring outcomes across product giants, high-growth
                unicorns, and global FinTech leaders.
              </p>
            </div>

            {/* Salary / Placement Scale Graphic */}
            <div className="grid grid-cols-2 gap-3 w-full md:w-[360px] shrink-0">
              <div className="rounded-xl bg-[#141418] border border-[#26262e] p-4">
                <div className="text-xs font-semibold text-[#9ca3af]">
                  Avg. CTC Hike
                </div>
                <div className="text-2xl font-black text-white mt-1">
                  128<span className="text-[#fa7328]">%</span>
                </div>
                <div className="mt-3 flex items-end gap-1.5 h-8">
                  <span className="w-2.5 h-3 rounded-t bg-white/15" />
                  <span className="w-2.5 h-4 rounded-t bg-white/25" />
                  <span className="w-2.5 h-6 rounded-t bg-[#fa7328]/60" />
                  <span className="w-2.5 h-8 rounded-t bg-[#fa7328]" />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-[#71717a] font-mono">
                  <span>15</span>
                  <span>20</span>
                  <span>25</span>
                  <span>32+</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#141418] border border-[#26262e] p-4">
                <div className="text-xs font-semibold text-[#9ca3af]">
                  Highest Package
                </div>
                <div className="text-2xl font-black text-white mt-1">
                  52 <span className="text-sm font-bold text-[#34d399]">LPA</span>
                </div>
                <div className="mt-3 flex items-end gap-1.5 h-8">
                  <span className="w-2.5 h-2 rounded-t bg-white/15" />
                  <span className="w-2.5 h-4 rounded-t bg-white/25" />
                  <span className="w-2.5 h-5 rounded-t bg-emerald-400/60" />
                  <span className="w-2.5 h-8 rounded-t bg-emerald-400" />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-[#71717a] font-mono">
                  <span>5</span>
                  <span>10</span>
                  <span>15</span>
                  <span>25+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Quote Card — Ankush Singla (matching step_34.png) */}
        <div className="rounded-3xl bg-[#0d0d0f] border border-[#252529] p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Portrait Frame */}
            <div className="md:col-span-5">
              <div className="relative h-[240px] md:h-[260px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#2d1f14] via-[#1c1612] to-[#0d0d10] border border-white/10 flex flex-col items-center justify-end">
                {/* Warm library bokeh */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(245,158,11,0.3), transparent 45%), radial-gradient(circle at 75% 30%, rgba(250,115,40,0.25), transparent 45%)',
                  }}
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#e0b394] to-[#b58161] border-2 border-white/25 shadow-xl flex items-center justify-center">
                    <span className="text-xl font-extrabold text-[#1f1612]">
                      AS
                    </span>
                  </div>
                  <div className="mt-3 w-40 h-28 rounded-t-[40px] bg-gradient-to-b from-[#334155] to-[#1e293b] border-t border-white/15 flex items-center justify-center">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/75">
                      Co-Founder
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote & Bio */}
            <div className="md:col-span-7 space-y-5">
              <blockquote className="text-[16px] md:text-[18px] leading-[28px] text-white/95 font-medium">
                &ldquo;The future belongs to those who combine ambition with
                action. With AI and new technologies creating exciting career
                opportunities, now is the best time to build a career. At Coding
                Ninjas, we help learners gain the right skills, stay focused,
                and turn their ambitions into real career success.&rdquo;
              </blockquote>

              <div>
                <div className="text-base font-extrabold text-white">
                  Ankush Singla
                </div>
                <div className="text-xs md:text-sm text-[#adadae] mt-0.5">
                  Stanford University, IIT Delhi | ex-Facebook, ex-Amazon
                </div>
              </div>
            </div>
          </div>

          {/* 4 Purple Highlight Pills */}
          <div className="pt-4 border-t border-[#202024] flex flex-wrap gap-2.5">
            {PILL_BADGES.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#241b38]/80 border border-[#6d4aff]/35 text-xs font-bold text-[#d8ccff]"
              >
                <Icon className="w-3.5 h-3.5 text-[#a78bfa]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Career Support & Floating Job Board Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Floating Job Card Graphic */}
          <div className="md:col-span-6">
            <div className="relative rounded-2xl border border-[#3a281e] bg-[#0f0c0b] p-6 overflow-hidden shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[320px] h-[140px] rounded-full blur-[50px] opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, #fa7328 0%, #7c2d12 60%, transparent 80%)',
                }}
              />

              <div className="relative z-10 rounded-xl bg-[#16161a] border border-[#2d2d35] p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#34d399] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      Live Hiring
                    </span>
                    <h4 className="mt-2 text-lg font-extrabold text-white">
                      Front end developer job
                    </h4>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                    <CompanyWordmark style="google" size="sm" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#c4c4c8]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#fa7328]" />
                    Google, Bangalore
                  </span>
                  <span className="font-bold text-white">35 LPA</span>
                  <span className="inline-flex items-center gap-1.5 text-[#9ca3af]">
                    <Clock className="w-3.5 h-3.5" />
                    Apply before 21 May, 9:30pm
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenJobs}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#fa7328] hover:bg-[#f96b24] text-white text-xs font-bold py-2.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>View this job</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenJobs}
                    className="flex-1 bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-bold py-2.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    View 4 more jobs
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2 Career Support Features */}
          <div className="md:col-span-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#18181b] border border-[#2d2d34] flex items-center justify-center shrink-0 text-[#fa7328]">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Curated Job boards
                </h3>
                <p className="mt-1 text-sm text-[#adadae]">
                  400+ live jobs &amp; new jobs added every month
                </p>
              </div>
            </div>

            <div className="border-t border-[#1e1e22] pt-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#18181b] border border-[#2d2d34] flex items-center justify-center shrink-0 text-[#60a5fa]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Resume, LinkedIn and Github profile building
                </h3>
                <p className="mt-1 text-sm text-[#adadae]">
                  Get tailored feedback on improving all your profiles
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
