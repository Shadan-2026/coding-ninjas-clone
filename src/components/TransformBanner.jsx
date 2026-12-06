import React from 'react';

export default function TransformBanner() {
  return (
    <section
      id="transform-career-section-v2"
      className="bg-black py-10 md:py-16"
    >
      <div className="max-w-[980px] mx-auto px-4 md:px-6">
        <div className="relative rounded-2xl overflow-hidden border border-[#27272e] min-h-[340px] md:min-h-[380px] flex items-center bg-gradient-to-r from-[#090d1f] via-[#171f3b] to-[#1a1826]">
          {/* Atmospheric Doorway Light Beam Artwork (matching step_43_shot_4.png) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {/* Glowing vertical portal slit */}
            <div
              className="absolute right-[24%] md:right-[22%] top-0 bottom-0 w-16 md:w-20 opacity-95"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(254,240,199,0.92) 55%, rgba(255,255,255,0.98) 72%, rgba(253,186,116,0.35) 100%)',
                boxShadow: '0 0 90px 30px rgba(251, 191, 36, 0.35)',
              }}
            />
            {/* Floor reflection cone */}
            <div
              className="absolute right-[12%] md:right-[14%] bottom-0 w-64 h-36 opacity-80 blur-sm"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(254,243,199,0.75) 0%, rgba(245,158,11,0.25) 45%, transparent 75%)',
              }}
            />
            {/* Silhouette figure standing in front of light */}
            <div className="absolute right-[26.5%] md:right-[24.2%] bottom-[22%] flex flex-col items-center opacity-90">
              <div className="w-3 h-3 rounded-full bg-[#1f1916]" />
              <div className="w-4 h-7 rounded-t bg-[#1f1916] mt-0.5" />
              <div className="flex gap-1 -mt-0.5">
                <div className="w-1.5 h-6 bg-[#1f1916]" />
                <div className="w-1.5 h-6 bg-[#1f1916]" />
              </div>
            </div>
            {/* Left-side readability dark scrim */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#070a18]/95 via-[#0b1024]/70 to-transparent" />
          </div>

          {/* Left-Aligned Headline + CTA */}
          <div className="relative z-10 p-7 md:p-12 max-w-[480px] space-y-6">
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-white leading-tight tracking-tight">
              Are you ready to transform your career?
            </h2>
            <a
              href="#explore-course-section"
              className="inline-flex items-center justify-center bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm md:text-[15px] px-6 py-3.5 rounded-xl transition-colors shadow-lg shadow-[#fa7328]/30"
            >
              Explore our courses now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
