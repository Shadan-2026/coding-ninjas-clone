import React from 'react';
import {
  Hospital,
  ShieldCheck,
  UtensilsCrossed,
  Users,
  Store,
  Play,
  Cpu,
  GraduationCap,
} from 'lucide-react';
import { BUILD_PROJECTS } from '../data/codingNinjasData';

function ProjectIcon({ type }) {
  const cls = 'w-14 h-14 text-white/85 stroke-[1.4]';
  switch (type) {
    case 'health':
      return <Hospital className={cls} />;
    case 'credit':
      return <ShieldCheck className={cls} />;
    case 'meal':
      return <UtensilsCrossed className={cls} />;
    case 'kabaddi':
      return <Users className={cls} />;
    case 'retail':
      return <Store className={cls} />;
    default:
      return <Cpu className={cls} />;
  }
}

const AI_GRID_ICONS = [
  { label: 'Claude', bg: '#d97757', symbol: '✳' },
  { label: 'HuggingFace', bg: '#f59e0b', symbol: '🤗' },
  { label: 'GitHub', bg: '#24292e', symbol: '⌥' },
  { label: 'LangChain', bg: '#1e293b', symbol: '🦜' },
  { label: 'Cursor', bg: '#0f172a', symbol: '⌘' },
  { label: 'Python', bg: '#2563eb', symbol: 'Py' },
  { label: 'OPENAI', bg: '#18181b', symbol: '◎', featured: true },
  { label: 'MIDJOURNEY', bg: '#111827', symbol: '⛵', featured: true },
  { label: 'CrewAI', bg: '#ea580c', symbol: '⚡', featured: true },
  { label: 'Gemini', bg: '#1d4ed8', symbol: '✦', featured: true },
  { label: 'FastAPI', bg: '#059669', symbol: '⚡' },
  { label: 'Docker', bg: '#0284c7', symbol: '🐳' },
];

export default function BuildWithAISection({ onPlayVideo }) {
  return (
    <section className="relative overflow-hidden bg-black py-16 md:py-24">
      {/* Purple Radial Grid Background (matching step_22.png) */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-grid-pattern opacity-80"
          style={{
            maskImage:
              'radial-gradient(ellipse 75% 70% at 50% 38%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 70% at 50% 38%, #000 35%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 w-[780px] h-[460px] rounded-full blur-[120px] opacity-65"
          style={{
            background:
              'radial-gradient(circle, #6d28d9 0%, #483b82 42%, rgba(0,0,0,0) 75%)',
          }}
        />

        <div className="relative z-10 max-w-[1040px] mx-auto px-4 md:px-6">
          <h2 className="text-center text-[28px] md:text-[34px] font-extrabold text-white tracking-tight mb-12">
            Build with AI like never before
          </h2>

          {/* Project Showcase Marquee */}
          <div className="relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-black to-transparent z-10" />

            <div className="animate-marquee-slow flex gap-5">
              {[...BUILD_PROJECTS, ...BUILD_PROJECTS].map((project, index) => (
                <div
                  key={`${project.id}-${index}`}
                  className="w-[260px] md:w-[280px] shrink-0 flex flex-col items-center text-center"
                >
                  {/* Dark Dotted Purple-Glow Tile */}
                  <div className="relative w-full h-[240px] rounded-2xl bg-[#09090c] border border-[#2c2540] flex items-center justify-center overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(167,139,250,0.45) 1px, transparent 1px)',
                        backgroundSize: '12px 12px',
                      }}
                    />
                    <div
                      className="absolute w-36 h-36 rounded-full blur-2xl opacity-75"
                      style={{
                        background:
                          'radial-gradient(circle, #7c3aed 0%, #4c1d95 55%, transparent 80%)',
                      }}
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <ProjectIcon type={project.iconType} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-[17px] font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs md:text-[13px] leading-relaxed text-[#adadae] max-w-[245px]">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Abhishek Optum Video Card + AI-Infused Curriculum Block */}
      <div className="relative z-10 max-w-[980px] mx-auto px-4 md:px-6 mt-16 md:mt-20 space-y-14">
        {/* Video Story Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <button
              type="button"
              onClick={() =>
                onPlayVideo({
                  name: 'Abhishek',
                  company: 'Optum',
                  role: 'AI/ML Engineer',
                  quote:
                    'Mastering fundamentals alongside real-world Generative AI projects gave me the confidence to transition into AI/ML engineering at Optum.',
                })
              }
              className="group relative w-full h-[300px] rounded-2xl overflow-hidden border border-[#2d2d2d] bg-gradient-to-br from-[#1f2430] via-[#14171f] to-[#0b0d12] text-left cursor-pointer shadow-2xl"
            >
              {/* Stylized Ambient Portrait Backdrop */}
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  background:
                    'radial-gradient(circle at 70% 35%, rgba(250,115,40,0.28), transparent 55%)',
                }}
              />
              {/* Illustrated Silhouette Avatar */}
              <div className="absolute right-6 bottom-0 w-48 h-56 flex items-end justify-center opacity-90 group-hover:scale-105 transition-transform duration-300">
                <div className="relative w-40 h-52 rounded-t-full bg-gradient-to-b from-[#334155] to-[#1e293b] border border-white/10 flex flex-col items-center pt-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e2b89b] to-[#b88668] border-2 border-white/20" />
                  <div className="mt-3 w-28 h-24 rounded-t-3xl bg-[#0f172a] border-t border-white/10 flex items-center justify-center">
                    <span className="text-[11px] font-bold text-[#fa7328] tracking-widest uppercase">
                      AI/ML
                    </span>
                  </div>
                </div>
              </div>

              {/* Top-left Watch video pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-bold text-white">
                <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-black ml-0.5" />
                </span>
                <span>Watch video</span>
              </div>

              {/* Bottom-left Optum + Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/85 to-transparent">
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="text-sm font-black tracking-tight text-[#ff612b]">
                    Optum
                  </span>
                  <span className="text-xs text-white/60">· Abhishek</span>
                </div>
                <p className="text-sm md:text-[15px] font-bold text-white leading-snug max-w-[340px]">
                  Abhishek believes mastering fundamentals is key in becoming a
                  good AI/ML Engineer
                </p>
              </div>
            </button>
          </div>

          {/* Curriculum Heading + Reflected 3D AI Icon Grid */}
          <div className="md:col-span-6 space-y-6">
            <h3 className="text-[24px] md:text-[28px] font-extrabold text-white leading-tight">
              AI infused curriculum curated by experts
            </h3>

            {/* 3D App-Icon Showcase Box (matching step_26.png) */}
            <div className="relative rounded-2xl border border-[#27272a] bg-gradient-to-b from-[#0b0b0e] to-[#121218] p-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/[0.06] to-transparent"
              />
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 relative z-10">
                {AI_GRID_ICONS.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-xl border border-white/15 p-2.5 flex flex-col items-center justify-center gap-1 shadow-lg transition-transform hover:-translate-y-1 ${
                      item.featured
                        ? 'bg-[#18181f] ring-1 ring-white/15'
                        : 'bg-[#141418]/90'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white shadow-inner"
                      style={{ backgroundColor: item.bg }}
                    >
                      {item.symbol}
                    </div>
                    <span className="text-[9px] font-extrabold tracking-wider text-white/80 truncate max-w-full">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Two Curriculum Highlights + Explore Courses CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#202024] pt-8 items-center">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1a1a1f] border border-[#2d2d34] flex items-center justify-center shrink-0 text-[#fa7328]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-white">
                Master key AI tools in your domain
              </h4>
              <p className="mt-1 text-sm text-[#adadae]">
                Learn the tools that matter and integrate them directly into
                your daily engineering workflow.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1a1a1f] border border-[#2d2d34] flex items-center justify-center shrink-0 text-[#a78bfa]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-white">
                Expert faculty
              </h4>
              <p className="mt-1 text-sm text-[#adadae]">
                Guided by IIT alumni, MAANG engineers, and AI practitioners
                building production systems.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <a
            href="#explore-section-v2"
            className="inline-flex items-center justify-center bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm px-8 py-3.5 rounded-xl transition-colors shadow-lg shadow-[#fa7328]/25"
          >
            Explore courses
          </a>
        </div>
      </div>
    </section>
  );
}
