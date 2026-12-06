import React, { useState } from 'react';
import { Zap, ChevronDown, CheckCircle2, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import {
  HERO_AI_TOOLS,
  EXPERIENCE_OPTIONS,
  TOPIC_CHOICES,
  WORKING_PRO_COURSES,
  COLLEGE_COURSES,
} from '../data/codingNinjasData';

function getRecommendedCourse(experience, topic) {
  const isCollege = experience.toLowerCase().includes('college');
  if (isCollege) {
    if (topic.includes('Data Analytics')) return COLLEGE_COURSES[0];
    if (topic.includes('Structures')) return COLLEGE_COURSES[2];
    return COLLEGE_COURSES[1];
  }
  if (topic.includes('Data Analytics')) return WORKING_PRO_COURSES[0];
  if (topic.includes('Generative AI')) return WORKING_PRO_COURSES[3];
  if (topic.includes('Data Science')) return WORKING_PRO_COURSES[7];
  if (topic.includes('Forward Deployed')) return WORKING_PRO_COURSES[8];
  if (topic.includes('Marketing')) return WORKING_PRO_COURSES[9];
  return WORKING_PRO_COURSES[5]; // Software Development Job Bootcamp with GenAI
}

export default function HeroSection({ onOpenCourse, onOpenWebinar }) {
  const [experience, setExperience] = useState('');
  const [topic, setTopic] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState('form'); // 'form' | 'loading' | 'result'
  const [recommended, setRecommended] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!experience) {
      setError('Please select your current experience level.');
      return;
    }
    if (!topic) {
      setError('Please select a topic of interest.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setPhase('loading');
    const match = getRecommendedCourse(experience, topic);

    setTimeout(() => {
      setRecommended(match);
      setPhase('result');
    }, 900);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-black pt-10 pb-16 md:pt-14 md:pb-24"
    >
      {/* Ambient Hero Blue Radial Glow behind Form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[340px] -translate-x-1/2 w-[780px] h-[520px] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #5780e9 0%, #394871 45%, rgba(0,0,0,0) 75%)',
        }}
      />

      <div className="relative z-10 max-w-[980px] mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161210] border border-[#3d2a1e] shadow-inner mb-6">
          <Zap className="w-4 h-4 text-[#fa7328] fill-[#fa7328]" />
          <span className="text-xs md:text-sm font-semibold text-white/90 tracking-wide">
            Ready to 10X your career!
          </span>
        </div>

        {/* Gradient Hero H1 */}
        <h1 className="hero-headline-gradient text-[34px] leading-[42px] md:text-[48px] md:leading-[60px] font-extrabold tracking-tight max-w-[680px]">
          Give your career an unfair AI advantage
        </h1>

        {/* Subheadline */}
        <p className="mt-4 text-[15px] md:text-[17px] text-[#d4d4d8] font-medium max-w-[520px]">
          The right AI tools integrated into your curriculum
        </p>

        {/* AI Tools Marquee */}
        <div className="relative w-full max-w-[660px] mt-7 mb-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />

          <div className="animate-marquee-fast flex items-center gap-8 py-1">
            {[...HERO_AI_TOOLS, ...HERO_AI_TOOLS].map((tool, idx) => (
              <div
                key={`${tool.name}-${idx}`}
                className="inline-flex items-center gap-2 shrink-0 px-2"
              >
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-extrabold border border-white/15 bg-white/5"
                  style={{ color: tool.color }}
                >
                  {tool.badge}
                </span>
                <span className="text-[15px] font-bold text-white/90 tracking-tight whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Glassmorphic Course-Finder Form Card */}
        <div className="w-full max-w-[540px] rounded-2xl border border-[#5a73b8]/40 bg-gradient-to-b from-[#1f263b]/85 via-[#28355c]/65 to-[#161c30]/90 backdrop-blur-xl shadow-[0_24px_80px_rgba(66,89,150,0.35)] p-6 md:p-8 text-left">
          {phase === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="text-[20px] md:text-[22px] font-bold text-white">
                Let&apos;s find the right course for you
              </h2>

              {/* Experience Radios */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-white/75">
                  Experience
                </label>
                <div className="space-y-2.5">
                  {EXPERIENCE_OPTIONS.map((option) => {
                    const selected = experience === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-3 cursor-pointer rounded-lg px-2 py-1 transition-colors ${
                          selected
                            ? 'text-white'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="experience"
                          value={option}
                          checked={selected}
                          onChange={() => setExperience(option)}
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'border-[#fa7328] bg-[#fa7328]/20'
                              : 'border-white/40 bg-transparent'
                          }`}
                        >
                          {selected && (
                            <span className="w-2 h-2 rounded-full bg-[#fa7328]" />
                          )}
                        </span>
                        <span className="text-sm font-medium">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Topic Select */}
              <div className="space-y-1.5">
                <label
                  htmlFor="topic-select"
                  className="block text-xs font-bold text-white/85"
                >
                  Select topic of interest
                </label>
                <div className="relative">
                  <select
                    id="topic-select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full appearance-none rounded-lg bg-white text-[#141414] text-sm font-semibold px-3.5 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#fa7328]"
                  >
                    <option value="" disabled>
                      Select your options/choices
                    </option>
                    {TOPIC_CHOICES.map((choice) => (
                      <option key={choice} value={choice}>
                        {choice}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#52525b] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hero-name"
                  className="block text-xs font-bold text-white/85"
                >
                  Name
                </label>
                <input
                  id="hero-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="w-full rounded-lg bg-white text-[#141414] placeholder:text-[#71717a] text-sm font-medium px-3.5 py-3 focus:outline-none focus:ring-2 focus:ring-[#fa7328]"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hero-phone"
                  className="block text-xs font-bold text-white/85"
                >
                  Phone Number
                </label>
                <input
                  id="hero-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full rounded-lg bg-white text-[#141414] placeholder:text-[#71717a] text-sm font-medium px-3.5 py-3 focus:outline-none focus:ring-2 focus:ring-[#fa7328]"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hero-email"
                  className="block text-xs font-bold text-white/85"
                >
                  Email
                </label>
                <input
                  id="hero-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="w-full rounded-lg bg-white text-[#141414] placeholder:text-[#71717a] text-sm font-medium px-3.5 py-3 focus:outline-none focus:ring-2 focus:ring-[#fa7328]"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-[#fca5a5] bg-red-950/50 border border-red-500/40 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-[15px] py-3.5 rounded-xl transition-all shadow-lg shadow-[#fa7328]/25 cursor-pointer"
              >
                Find your course
              </button>

              {/* Consent */}
              <p className="text-[11px] leading-relaxed text-white/65">
                I authorise Coding Ninjas to contact me with course updates
                &amp; offers via Email/SMS/Whatsapp/Call. I have read and agree
                to{' '}
                <a
                  href="#footer"
                  className="underline text-white/85 hover:text-white"
                >
                  Privacy Policy
                </a>{' '}
                &amp;{' '}
                <a
                  href="#footer"
                  className="underline text-white/85 hover:text-white"
                >
                  Terms of use
                </a>
                .
              </p>
            </form>
          )}

          {phase === 'loading' && (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#fa7328]/30 border-t-[#fa7328] animate-spin" />
              <p className="text-base font-bold text-white">
                Just a moment, we&apos;re finding the right course for you....
              </p>
              <p className="text-xs text-white/70">
                Matching {experience} &amp; {topic}
              </p>
            </div>
          )}

          {phase === 'result' && recommended && (
            <div className="space-y-5 py-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#fb923c] uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Recommended for {name}
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    Hey {name}, we&apos;ve found just the course for you!
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase('form')}
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Search again"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#141414]/90 border border-[#fa7328]/40 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#fa7328]/20 text-[#fb923c] border border-[#fa7328]/40">
                    {recommended.programType}
                  </span>
                  <span className="text-xs text-[#adadae] font-semibold">
                    {recommended.duration} · {recommended.aiToolsCount}
                  </span>
                </div>

                <h4 className="text-lg font-extrabold text-white">
                  {recommended.title}
                </h4>

                <ul className="space-y-2 pt-1">
                  <li className="flex items-center gap-2 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0" />
                    <span>Job ready AI-infused curriculum</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0" />
                    <span>15+ industry ready projects</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0" />
                    <span>95% placement rate</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCourse(recommended)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Visit course page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWebinar(recommended)}
                  className="flex-1 inline-flex items-center justify-center bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Book a free webinar to learn more
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
