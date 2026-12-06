import React, { useRef } from 'react';
import {
  Flame,
  TrendingUp,
  Sparkles,
  Code2,
  BarChart3,
  Bot,
  Megaphone,
  Binary,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  WORKING_PRO_FILTERS,
  WORKING_PRO_COURSES,
  COLLEGE_FILTERS,
  COLLEGE_COURSES,
} from '../data/codingNinjasData';
import { PartnerBadge } from './BrandLogo';

function DomainIcon({ domain, className = 'w-4 h-4' }) {
  switch (domain) {
    case 'Popular':
      return <Flame className={`${className} text-[#fa7328]`} />;
    case 'Data Analytics':
      return <TrendingUp className={`${className} text-[#38bdf8]`} />;
    case 'Generative AI':
      return <Sparkles className={`${className} text-[#facc15]`} />;
    case 'Software Development':
      return <Code2 className={`${className} text-[#34d399]`} />;
    case 'Data Science':
      return <BarChart3 className={`${className} text-[#f472b6]`} />;
    case 'Forward Deployed Engineering':
      return <Bot className={`${className} text-[#fb923c]`} />;
    case 'Marketing & AI':
      return <Megaphone className={`${className} text-[#fb7185]`} />;
    case 'DSA':
    case 'Data Structures and Algorithms':
      return <Binary className={`${className} text-[#a78bfa]`} />;
    default:
      return <Sparkles className={`${className} text-[#38bdf8]`} />;
  }
}

function CourseBannerGraphic({ course }) {
  return (
    <div
      className={`relative h-[132px] w-full rounded-xl overflow-hidden bg-gradient-to-br ${course.bannerTheme} border border-white/10`}
    >
      {/* Subtle geometric tech grid & glowing orb */}
      <div className="absolute inset-0 bg-grid-fine opacity-45" />
      <div
        className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full blur-2xl opacity-50"
        style={{ background: course.accentColor }}
      />

      {/* Simulated Laptop / Analytics / Code Artwork */}
      <div className="absolute right-3 bottom-2 w-40 h-24 rounded-lg bg-[#0c0d12]/80 border border-white/15 p-2.5 shadow-xl transform rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300">
        <div className="flex items-center gap-1 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-20 rounded bg-white/25" />
          <div className="grid grid-cols-3 gap-1 pt-1">
            <div
              className="h-9 rounded opacity-70"
              style={{ background: `${course.accentColor}40` }}
            />
            <div
              className="h-9 rounded opacity-90"
              style={{ background: `${course.accentColor}65` }}
            />
            <div className="h-9 rounded bg-white/10" />
          </div>
        </div>
      </div>

      {/* Top-Left Domain Pill */}
      <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15">
        <DomainIcon domain={course.domain} className="w-3.5 h-3.5" />
        <span className="text-[11px] font-bold text-white tracking-wide">
          {course.domain}
        </span>
      </div>
    </div>
  );
}

function CourseCard({ course, onSelect }) {
  return (
    <article
      onClick={() => onSelect(course)}
      className="group w-[300px] sm:w-[320px] shrink-0 rounded-2xl bg-[#141414] border border-[#262626] hover:border-[#fa7328]/60 p-4 flex flex-col justify-between transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(250,115,40,0.12)]"
    >
      <div>
        <CourseBannerGraphic course={course} />

        {/* Partner Row */}
        <div className="mt-4 flex items-center gap-3 min-h-[38px]">
          <PartnerBadge type={course.partnerType} />
          <span className="text-xs font-semibold text-[#c4c4c8] line-clamp-2 leading-snug">
            {course.partner}
          </span>
        </div>

        {/* Course Title */}
        <h4 className="mt-3 text-[16px] font-bold text-white leading-[23px] line-clamp-2 min-h-[46px] group-hover:text-[#ff9c66] transition-colors">
          {course.title}
        </h4>

        {/* Duration & Enrollment */}
        <div className="mt-3 flex items-center gap-2.5 text-xs text-[#9ca3af] font-medium">
          <span>{course.duration}</span>
          <span className="text-[#403f3f]">|</span>
          <span className={course.closed ? 'text-[#9ca3af]/80' : 'text-[#d4d4d8]'}>
            {course.enrollment}
          </span>
        </div>
      </div>

      {/* Bottom AI Tools + Program Type Pills */}
      <div className="mt-5 pt-3 border-t border-[#222225] flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#1f1f22] border border-[#2d2d32]">
          <span className="inline-flex items-center -space-x-1">
            <span className="w-4 h-4 rounded-full bg-[#10a37f] text-[8px] font-bold text-white flex items-center justify-center ring-1 ring-[#141414]">
              AI
            </span>
            <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-[8px] font-bold text-white flex items-center justify-center ring-1 ring-[#141414]">
              ✦
            </span>
          </span>
          <span className="text-[11px] font-bold text-white/90 whitespace-nowrap">
            {course.aiToolsCount}
          </span>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-[#1f1f22] border border-[#2d2d32] text-[11px] font-bold text-white/90 whitespace-nowrap">
          {course.programType}
        </span>
      </div>
    </article>
  );
}

function CourseTrack({
  id,
  heading,
  filters,
  activeFilter,
  onFilterChange,
  courses,
  onSelectCourse,
}) {
  const scrollRef = useRef(null);

  const scrollByCards = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  const filteredCourses =
    activeFilter === 'Popular'
      ? courses.filter((c) => c.popular)
      : courses.filter(
          (c) =>
            c.domain === activeFilter ||
            c.filterKey === activeFilter
        );

  const visibleCourses =
    filteredCourses.length > 0 ? filteredCourses : courses;

  return (
    <div id={id} className="space-y-5">
      <h3 className="text-[20px] md:text-[22px] font-bold text-white">
        {heading}
      </h3>

      {/* Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                isActive
                  ? 'border-[#FF8119] bg-[#FF8119]/15 text-white shadow-[0_0_20px_rgba(255,129,25,0.18)]'
                  : 'border-[#2d2d2d] bg-[#1a1a1a] text-[#adadae] hover:text-white hover:border-[#403f3f]'
              }`}
            >
              <DomainIcon domain={filter} className="w-4 h-4" />
              <span>{filter}</span>
            </button>
          );
        })}
      </div>

      {/* Horizontal Carousel */}
      <div className="border-t border-[#1e1e20] pt-5">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2"
        >
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelect={onSelectCourse}
            />
          ))}
        </div>

        {/* Carousel Prev / Next Controls */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label={`Previous ${heading} courses`}
            className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#26262a] border border-[#2d2d2d] flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label={`Next ${heading} courses`}
            className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#26262a] border border-[#2d2d2d] flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExploreCourses({
  proFilter,
  setProFilter,
  collegeFilter,
  setCollegeFilter,
  onSelectCourse,
}) {
  return (
    <section
      id="explore-course-section"
      className="bg-black py-14 md:py-20 border-t border-[#141416]"
    >
      <div
        id="explore-section-v2"
        className="max-w-[1000px] mx-auto px-4 md:px-6 space-y-12"
      >
        <div className="text-center">
          <h2 className="text-[28px] md:text-[34px] font-extrabold text-white tracking-tight">
            Explore all our courses
          </h2>
        </div>

        <CourseTrack
          id="working-professionals-track"
          heading="For working professionals"
          filters={WORKING_PRO_FILTERS}
          activeFilter={proFilter}
          onFilterChange={setProFilter}
          courses={WORKING_PRO_COURSES}
          onSelectCourse={onSelectCourse}
        />

        <CourseTrack
          id="college-students-track"
          heading="For College Students"
          filters={COLLEGE_FILTERS}
          activeFilter={collegeFilter}
          onFilterChange={setCollegeFilter}
          courses={COLLEGE_COURSES}
          onSelectCourse={onSelectCourse}
        />
      </div>
    </section>
  );
}
