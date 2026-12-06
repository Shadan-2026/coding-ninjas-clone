import React from 'react';
import { Box, Users } from 'lucide-react';
import { TENX_SPEAKERS } from '../data/codingNinjasData';

export default function TenXClubSection() {
  return (
    <section
      id="tenx-club"
      className="relative bg-black py-16 md:py-24 overflow-hidden border-t border-[#141416]"
    >
      {/* Subtle deep purple top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[120px] opacity-30"
        style={{
          background:
            'radial-gradient(circle, #6200ee 0%, #2f154c 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-[980px] mx-auto px-4 md:px-6 space-y-10">
        {/* Heading + 10X Club Emblem */}
        <div className="flex flex-col items-center text-center space-y-5">
          <h2 className="text-[28px] md:text-[34px] font-extrabold text-white tracking-tight max-w-[600px]">
            Access CN&apos;s premium Student community the 10X Club
          </h2>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#271845] via-[#3a2166] to-[#271845] border border-[#7c3aed]/40 shadow-[0_0_40px_rgba(124,58,237,0.28)]">
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-amber-300 via-orange-400 to-purple-300 bg-clip-text text-transparent">
              10X
            </span>
            <span className="h-5 w-px bg-white/20" />
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-white">
              Club
            </span>
          </div>
        </div>

        {/* 2 Feature Cards (Purple glow + Amber glow matching step_43_shot_2.png) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl border border-[#2a2338] bg-[#0a090d] p-6 md:p-7 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[340px] h-[160px] rounded-full blur-[50px] opacity-60"
              style={{
                background:
                  'radial-gradient(circle, #6d28d9 0%, #3b0764 55%, transparent 85%)',
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-purple-300">
                <Box className="w-5 h-5" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Weekly talks with CXO&apos;s
              </h3>
              <p className="text-sm text-[#adadae] leading-relaxed">
                Learn from the best in the industry by interacting with top
                talent
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl border border-[#2e261b] bg-[#0b0a07] p-6 md:p-7 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[340px] h-[160px] rounded-full blur-[50px] opacity-55"
              style={{
                background:
                  'radial-gradient(circle, #b45309 0%, #451a03 55%, transparent 85%)',
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-amber-300">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Workshops, Hackathons and more
              </h3>
              <p className="text-sm text-[#adadae] leading-relaxed">
                Get a chance to network with peers and constantly improve your
                skillset
              </p>
            </div>
          </div>
        </div>

        {/* Speaker Marquee */}
        <div className="pt-4 space-y-5">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9ca3af]">
              COMMUNITY EXCLUSIVE
            </div>
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-white mt-1">
              Weekly chats with top industry talent
            </h3>
          </div>

          <div className="relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-black to-transparent z-10" />

            <div className="animate-marquee-slow flex gap-4">
              {[...TENX_SPEAKERS, ...TENX_SPEAKERS].map((speaker, idx) => (
                <div
                  key={`${speaker.name}-${idx}`}
                  className="w-[230px] shrink-0 rounded-2xl bg-[#111114] border border-[#242429] p-5 flex flex-col justify-between min-h-[180px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-extrabold text-white shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${speaker.color}, #18181b)`,
                      }}
                    >
                      {speaker.initials}
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 border border-white/10 text-white/75">
                      {speaker.org}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="text-sm font-bold text-white leading-snug">
                      {speaker.name}
                    </div>
                    <div className="text-xs text-[#9ca3af] mt-1 line-clamp-2">
                      {speaker.role}
                    </div>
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
