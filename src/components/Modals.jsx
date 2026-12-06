import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  Play,
  MapPin,
  Send,
  Calendar,
} from 'lucide-react';
import { NinjaIcon, PartnerBadge } from './BrandLogo';

export function CourseModal({ course, onClose, onBookCallback }) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-2xl bg-[#141417] border border-[#2d2d35] p-6 md:p-7 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <PartnerBadge type={course.partnerType} />
            <div>
              <span className="text-xs font-bold text-[#fa7328] uppercase tracking-wider">
                {course.programType}
              </span>
              <div className="text-xs text-[#adadae]">{course.partner}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-xl font-extrabold text-white leading-snug">
          {course.title}
        </h3>

        <div className="flex flex-wrap gap-2.5 text-xs font-bold">
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#fa7328]" />
            {course.duration}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" />
            {course.aiToolsCount}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90">
            {course.enrollment}
          </span>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af]">
            Program Highlights
          </h4>
          <ul className="space-y-2">
            {(course.highlights || []).map((hl, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#e4e4e7]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af]">
            Core Curriculum Modules
          </h4>
          <div className="flex flex-wrap gap-2">
            {(course.curriculum || []).map((mod) => (
              <span
                key={mod}
                className="px-3 py-1.5 rounded-lg bg-[#1c1c21] border border-[#2d2d36] text-xs font-semibold text-white/90"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={course.closed}
            onClick={() => onBookCallback(course)}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-colors cursor-pointer ${
              course.closed
                ? 'bg-[#27272a] text-[#71717a] cursor-not-allowed'
                : 'bg-[#fa7328] hover:bg-[#f96b24] text-white shadow-lg shadow-[#fa7328]/25'
            }`}
          >
            {course.closed
              ? 'Enrolment Currently Closed'
              : 'Request Free Callback & Syllabus'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="py-3 px-5 rounded-xl border border-[#2d2d35] bg-white/5 hover:bg-white/10 text-sm font-bold text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function LoginModal({ open, onClose }) {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] rounded-2xl bg-[#141417] border border-[#2d2d35] p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <NinjaIcon size={28} />
            <span className="text-lg font-extrabold text-white">
              Login to Coding Ninjas
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (phoneOrEmail.trim()) setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#adadae]">
                Email or Phone Number
              </label>
              <input
                type="text"
                required
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="Enter registered email or phone"
                className="w-full rounded-lg bg-[#1d1d22] border border-[#303038] text-white px-3.5 py-3 text-sm focus:outline-none focus:border-[#fa7328]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
            >
              Continue with OTP
            </button>
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#27272c]" />
              <span className="mx-3 text-[11px] font-bold text-[#71717a] uppercase">
                or
              </span>
              <div className="flex-grow border-t border-[#27272c]" />
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="w-full bg-white text-[#141414] hover:bg-gray-100 font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
            >
              Continue with Google
            </button>
          </form>
        ) : (
          <div className="py-4 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#34d399] mx-auto" />
            <h4 className="text-base font-bold text-white">
              Verification Link Sent!
            </h4>
            <p className="text-xs text-[#adadae]">
              Check {phoneOrEmail || 'your Google account'} for your instant
              sign-in link.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-2 px-5 py-2.5 rounded-xl bg-[#fa7328] text-white font-bold text-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function VideoModal({ video, onClose }) {
  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] rounded-2xl bg-[#141417] border border-[#2d2d35] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 flex items-center justify-between border-b border-[#25252b]">
          <div>
            <div className="text-sm font-extrabold text-white">
              {video.name} · {video.company}
            </div>
            <div className="text-xs text-[#adadae]">{video.role}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="h-[220px] rounded-xl bg-gradient-to-br from-[#1f2433] via-[#14151c] to-[#0b0b0f] border border-white/10 flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#fa7328] flex items-center justify-center shadow-lg shadow-[#fa7328]/30">
              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
              Alumni Story · {video.company}
            </div>
            <p className="text-sm text-white/90 font-medium max-w-[380px]">
              &ldquo;{video.quote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const SAMPLE_JOBS = [
  { role: 'Front end developer', company: 'Google', location: 'Bangalore', ctc: '35 LPA', deadline: '21 May, 9:30pm' },
  { role: 'SDE - 1 (Backend & GenAI)', company: 'Amazon', location: 'Hyderabad', ctc: '32 LPA', deadline: '24 May, 6:00pm' },
  { role: 'Data Analyst - AI Insights', company: 'Swiggy', location: 'Bangalore', ctc: '24 LPA', deadline: '28 May, 11:59pm' },
  { role: 'Software Engineer (Full Stack)', company: 'Microsoft', location: 'Noida', ctc: '34 LPA', deadline: '30 May, 8:00pm' },
  { role: 'Applied AI Engineer', company: 'Razorpay', location: 'Bangalore', ctc: '28 LPA', deadline: '02 Jun, 5:00pm' },
];

export function JobsModal({ open, onClose }) {
  const [appliedIdx, setAppliedIdx] = useState(null);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-2xl bg-[#141417] border border-[#2d2d35] p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Curated Coding Ninjas Job Board
            </h3>
            <p className="text-xs text-[#adadae]">
              400+ active openings exclusive to bootcamp &amp; certification learners
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {SAMPLE_JOBS.map((job, idx) => (
            <div
              key={job.role + job.company}
              className="rounded-xl bg-[#1b1b20] border border-[#2c2c34] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="text-sm font-bold text-white">{job.role}</div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#adadae]">
                  <span className="font-semibold text-white/85">
                    {job.company}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#fa7328]" />
                    {job.location}
                  </span>
                  <span className="font-bold text-[#34d399]">{job.ctc}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAppliedIdx(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                  appliedIdx === idx
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                    : 'bg-[#fa7328] hover:bg-[#f96b24] text-white'
                }`}
              >
                {appliedIdx === idx ? 'Applied ✓' : 'Quick Apply'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WebinarModal({ course, onClose }) {
  const [booked, setBooked] = useState(false);
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-2xl bg-[#141417] border border-[#2d2d35] p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#fa7328] font-bold text-sm">
            <Calendar className="w-4 h-4" />
            <span>Free Live Webinar &amp; Counseling</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h4 className="text-lg font-extrabold text-white">{course.title}</h4>

        {!booked ? (
          <div className="space-y-4">
            <p className="text-sm text-[#adadae]">
              Reserve your free seat for the upcoming live walkthrough with a
              senior mentor &amp; receive the full syllabus brochure.
            </p>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="w-full bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm py-3 rounded-xl cursor-pointer"
            >
              Confirm Free Seat
            </button>
          </div>
        ) : (
          <div className="py-3 text-center space-y-2">
            <CheckCircle2 className="w-9 h-9 text-[#34d399] mx-auto" />
            <div className="text-sm font-bold text-white">
              Seat Confirmed!
            </div>
            <p className="text-xs text-[#adadae]">
              Our academic counselor will reach out shortly with the joining
              link and brochure.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function NinjaAssistantWidget({ onExploreClick }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I am Ninja Assistant. Looking for a Job Bootcamp, IIT Certification, or DSA prep?',
    },
  ]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: clean },
      {
        from: 'bot',
        text: 'We have AI-integrated Job Bootcamps and IIT Madras / IIT Mandi Certifications starting soon! Click "Explore courses" below to compare tracks.',
      },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-16 lg:bottom-6 right-5 z-40">
      {open && (
        <div className="mb-3 w-[310px] rounded-2xl bg-[#141418] border border-[#2f2f38] shadow-2xl overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-[#1c1c22] border-b border-[#2d2d35] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <NinjaIcon size={24} />
              <div>
                <div className="text-xs font-extrabold text-white">
                  Ninja Assistant
                </div>
                <div className="text-[10px] text-[#34d399] font-semibold">
                  ● Online now
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 max-h-[240px] overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl leading-relaxed ${
                  m.from === 'bot'
                    ? 'bg-[#1f1f26] text-white/90 mr-6'
                    : 'bg-[#fa7328] text-white ml-6'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="px-3 pb-2 flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onExploreClick();
              }}
              className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#fa7328]/15 border border-[#fa7328]/40 text-[#fb923c] hover:bg-[#fa7328]/25 cursor-pointer"
            >
              Explore courses
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 border-t border-[#25252c] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about courses..."
              className="flex-1 bg-[#1d1d22] rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#71717a] focus:outline-none"
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-lg bg-[#fa7328] hover:bg-[#f96b24] text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Circular White Coding Ninjas Button (seen in all screenshots) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Ninja Assistant"
        className="w-13 h-13 rounded-full bg-white hover:scale-105 transition-transform shadow-[0_8px_30px_rgba(0,0,0,0.6)] flex items-center justify-center border border-white/40 cursor-pointer ml-auto"
      >
        <NinjaIcon size={34} />
      </button>
    </div>
  );
}
