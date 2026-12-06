import React, { useState } from 'react';
import { Play, Quote, Cloud, Mic } from 'lucide-react';
import { CompanyWordmark } from './BrandLogo';
import { TESTIMONIALS_EXTRA } from '../data/codingNinjasData';

const VIDEO_STORIES = [
  {
    name: 'Shivani',
    companyStyle: 'google',
    companyName: 'Google',
    role: 'Software Engineer at Google',
    gradient: 'from-[#281e1a] via-[#1b1513] to-[#0d0d10]',
    accent: '#4285F4',
    quote:
      'Consistent problem solving, live mentor code reviews, and AI-assisted mock interviews made all the difference when cracking my Google loop.',
  },
  {
    name: 'Simran',
    companyStyle: 'microsoft',
    companyName: 'Microsoft',
    role: 'Software Engineer at Microsoft',
    gradient: 'from-[#17212b] via-[#121820] to-[#0b0d12]',
    accent: '#00A4EF',
    quote:
      'Coding Ninjas helped me bridge the gap between college theory and production engineering—leading straight to my offer at Microsoft.',
  },
];

export default function TestimonialsSection({ onPlayVideo }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="bg-black py-16 md:py-24 border-t border-[#141416]">
      <div className="max-w-[980px] mx-auto px-4 md:px-6 space-y-10">
        <h2 className="text-center text-[28px] md:text-[34px] font-extrabold text-white tracking-tight">
          Our students loved an AI first certification
        </h2>

        {/* Featured Text Testimonial — Vaibhav Dubey */}
        <div className="rounded-3xl bg-[#111114] border border-[#25252b] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-5 flex-1">
            <Quote className="w-7 h-7 text-[#fa7328]/70" />
            <p className="text-[16px] md:text-[18px] leading-[28px] text-white/95 font-medium">
              I am immensely gratified by the GenAI program at Coding Ninjas,
              which elevated my understanding from fundamentals to advanced
              mastery. They don&apos;t merely teach technology; they instil a
              lasting passion and intellectual confidence.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fa7328] to-[#b45309] flex items-center justify-center font-extrabold text-white text-sm shrink-0">
                VD
              </div>
              <div>
                <div className="font-bold text-white text-base">
                  Vaibhav Dubey
                </div>
                <div className="text-xs text-[#adadae]">SMTS at Salesforce</div>
              </div>
              <div className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00A1E0]/15 border border-[#00A1E0]/35 text-[#38bdf8] text-xs font-extrabold">
                <Cloud className="w-3.5 h-3.5 fill-[#38bdf8]" />
                <span>salesforce</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2 Video Testimonial Cards (matching step_43_shot_1.png) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIDEO_STORIES.map((story) => (
            <button
              key={story.name}
              type="button"
              onClick={() =>
                onPlayVideo({
                  name: story.name,
                  company: story.companyName,
                  role: story.role,
                  quote: story.quote,
                })
              }
              className={`group relative h-[280px] md:h-[300px] rounded-2xl overflow-hidden border border-[#26262b] bg-gradient-to-br ${story.gradient} text-left cursor-pointer shadow-xl`}
            >
              {/* Podcast Studio Visual */}
              <div className="absolute right-6 bottom-0 w-44 h-52 flex flex-col items-center justify-end opacity-90 group-hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f1c7ad] to-[#b98365] border-2 border-white/20" />
                <div className="mt-2 w-32 h-24 rounded-t-3xl bg-[#27272a] border-t border-white/15 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-white/40" />
                </div>
              </div>

              {/* Top-left Watch video Pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-bold text-white">
                <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-black ml-0.5" />
                </span>
                <span>Watch video</span>
              </div>

              {/* Bottom-left Name + Brand Logo */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="text-lg font-extrabold text-white mb-1">
                  {story.name}
                </div>
                <CompanyWordmark style={story.companyStyle} size="sm" />
              </div>
            </button>
          ))}
        </div>

        {/* Extra Expanded Testimonials */}
        {showMore && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {TESTIMONIALS_EXTRA.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-[#111114] border border-[#26262c] p-5 flex flex-col justify-between space-y-4"
              >
                <p className="text-sm text-[#e4e4e7] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-[#222228]">
                  <div className="text-sm font-bold text-white">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#fa7328] font-semibold">
                    {item.role}
                  </div>
                  <div className="text-[11px] text-[#838485] mt-0.5">
                    {item.program}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="px-6 py-3 rounded-xl border border-[#2d2d34] bg-[#141418] hover:bg-[#1c1c22] text-sm font-bold text-white transition-colors cursor-pointer"
          >
            {showMore ? 'Show fewer testimonials' : 'View more testimonials'}
          </button>
        </div>
      </div>
    </section>
  );
}
