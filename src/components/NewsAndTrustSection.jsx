import React from 'react';
import { Star, Award, ShieldCheck } from 'lucide-react';
import { PRESS_ARTICLES } from '../data/codingNinjasData';
import { NinjaIcon } from './BrandLogo';

function LaurelWreath({ flip = false }) {
  return (
    <svg
      width="72"
      height="150"
      viewBox="0 0 72 150"
      fill="none"
      className={`text-[#26272e] shrink-0 ${flip ? 'scale-x-[-1]' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M52 138C25 118 14 82 22 40C25 25 32 14 40 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {[
        [34, 16],
        [27, 30],
        [22, 46],
        [19, 63],
        [19, 80],
        [23, 97],
        [30, 113],
        [41, 127],
      ].map(([cx, cy], i) => (
        <ellipse
          key={i}
          cx={cx - 8}
          cy={cy}
          rx="8"
          ry="4"
          transform={`rotate(${-35 + i * 7} ${cx - 8} ${cy})`}
          fill="currentColor"
        />
      ))}
      {[
        [42, 22],
        [35, 36],
        [30, 52],
        [28, 68],
        [28, 84],
        [32, 100],
        [39, 114],
      ].map(([cx, cy], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="7.5"
          ry="3.8"
          transform={`rotate(${25 + i * 4} ${cx} ${cy})`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export default function NewsAndTrustSection() {
  return (
    <section className="bg-black py-16 md:py-24 border-t border-[#141416]">
      <div className="max-w-[980px] mx-auto px-4 md:px-6 space-y-20">
        {/* In The News */}
        <div className="space-y-8">
          <h2 className="text-center md:text-left text-[28px] md:text-[32px] font-extrabold text-white tracking-tight">
            In The News
          </h2>

          {/* Featured InfoEdge x Coding Ninjas Card */}
          <div className="rounded-3xl bg-[#0b0d12] border border-[#232732] p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-2xl font-extrabold text-white">
                InfoEdge x Coding Ninjas
              </h3>
              <p className="text-sm md:text-[15px] text-[#adadae] leading-relaxed">
                Coding Ninjas has become a subsidiary under the InfoEdge group.
                Exciting collaboration with Naukri.com in works
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="relative h-[170px] rounded-2xl overflow-hidden border border-indigo-400/25 bg-gradient-to-br from-[#2563eb] via-[#3b28cc] to-[#311068] flex items-center justify-center p-6">
                <div className="absolute inset-0 bg-grid-fine opacity-55" />
                <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 text-white">
                  <div className="inline-flex items-center gap-2">
                    <NinjaIcon size={32} />
                    <span className="text-lg md:text-xl font-extrabold tracking-tight">
                      coding<span className="font-normal">ninjas</span>
                    </span>
                  </div>
                  <span className="text-white/75 font-bold text-lg">×</span>
                  <div className="inline-flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-white text-[#2563eb] font-black text-base flex items-center justify-center">
                      i
                    </span>
                    <span className="text-xl font-extrabold tracking-tight">
                      naukri
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Press Cards (matching step_61_shot_1.png) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRESS_ARTICLES.map((item) => (
              <div
                key={item.outlet}
                className="rounded-2xl bg-[#0e0e11] border border-[#25252b] p-6 flex flex-col justify-between space-y-5 hover:border-[#403f47] transition-colors"
              >
                <div className="inline-flex items-center justify-center self-start px-5 py-2.5 rounded-full bg-white shadow">
                  <span
                    className="text-xs font-extrabold tracking-tight"
                    style={{ color: item.accent }}
                  >
                    {item.outlet}
                  </span>
                </div>
                <p className="text-sm md:text-[15px] font-semibold text-white/90 leading-relaxed">
                  {item.headline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted by Learners (matching step_137_shot_1.png) */}
        <div className="text-center space-y-8 py-4">
          <div className="space-y-3">
            <h2 className="text-[28px] md:text-[32px] font-extrabold text-white tracking-tight">
              Trusted by learners
            </h2>
            <p className="text-sm md:text-base text-[#adadae] max-w-[560px] mx-auto">
              1,50,000+ Coding Ninjas alumni from 1,100+ companies &amp; 4,400+
              colleges working in top product companies
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 md:gap-12">
            <LaurelWreath />

            <div className="space-y-6 text-left">
              {/* CourseReport */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#65a30d] flex items-center justify-center font-black text-white text-sm shrink-0">
                  CR
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-extrabold text-white text-base">
                    <span>4.9</span>
                    <Star className="w-4 h-4 text-[#facc15] fill-[#facc15]" />
                  </div>
                  <div className="text-xs text-[#9ca3af]">50+ reviews</div>
                </div>
              </div>

              {/* Google */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#18181b] border border-[#2d2d34] flex items-center justify-center font-black text-lg shrink-0">
                  <span className="bg-gradient-to-br from-[#4285F4] via-[#EA4335] to-[#FBBC05] bg-clip-text text-transparent">
                    G
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-extrabold text-white text-base">
                    <span>4.6</span>
                    <Star className="w-4 h-4 text-[#facc15] fill-[#facc15]" />
                  </div>
                  <div className="text-xs text-[#9ca3af]">2000+ reviews</div>
                </div>
              </div>

              {/* Coding Ninjas */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#18181b] border border-[#2d2d34] flex items-center justify-center shrink-0">
                  <NinjaIcon size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-extrabold text-white text-base">
                    <span>4.7</span>
                    <Star className="w-4 h-4 text-[#facc15] fill-[#facc15]" />
                  </div>
                  <div className="text-xs text-[#9ca3af]">10,000+ reviews</div>
                </div>
              </div>
            </div>

            <LaurelWreath flip />
          </div>
        </div>

        {/* We are recognised, trusted, accredited! (NSDC) */}
        <div className="space-y-6">
          <h2 className="text-center md:text-left text-[26px] md:text-[32px] font-extrabold text-white tracking-tight">
            We are recognised, trusted, accredited!
          </h2>

          <div className="rounded-3xl bg-[#0e0e11] border border-[#25252b] p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* NSDC Certificate Artwork */}
            <div className="md:col-span-5">
              <div className="rounded-xl bg-white text-[#111827] p-5 border-4 border-[#3b82f6]/35 shadow-xl relative overflow-hidden">
                <div className="border border-[#93c5fd] p-4 rounded text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-orange-50 text-[#fa7328] mx-auto">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-black tracking-widest uppercase text-[#1e3a8a]">
                    N · S · D · C
                  </div>
                  <div className="text-sm font-extrabold text-[#111827]">
                    Certificate of Partnership
                  </div>
                  <p className="text-[10px] text-[#4b5563]">
                    This is to certify that Coding Ninjas (Sunrise Mentors Pvt.
                    Ltd.) is an approved training partner.
                  </p>
                  <div className="pt-2 flex items-center justify-between text-[8px] font-mono text-[#6b7280] border-t border-gray-200">
                    <span>NSDC/2025-26/10252</span>
                    <span>Skill India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description + White Pill NSDC Badge */}
            <div className="md:col-span-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#fa7328]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                NSDC approved training partners
              </h3>
              <p className="text-sm md:text-[15px] text-[#adadae] leading-relaxed">
                Assurance of quality &amp; industry relevance of our teaching
                material from National Skill Development Corporation
              </p>
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white text-[#111827] shadow">
                <span className="font-black text-sm tracking-wider text-[#1e3a8a]">
                  N·S·D·C
                </span>
                <span className="h-5 w-px bg-gray-300" />
                <span className="text-[10px] font-bold leading-tight text-left text-[#374151]">
                  National Skill Development
                  <br />
                  Corporation
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
