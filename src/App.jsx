import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExploreCourses from './components/ExploreCourses';
import BuildWithAISection from './components/BuildWithAISection';
import NextGenLearningSection from './components/NextGenLearningSection';
import OutcomesSection from './components/OutcomesSection';
import TestimonialsSection from './components/TestimonialsSection';
import TenXClubSection from './components/TenXClubSection';
import TransformBanner from './components/TransformBanner';
import NewsAndTrustSection from './components/NewsAndTrustSection';
import Footer from './components/Footer';
import {
  CourseModal,
  LoginModal,
  VideoModal,
  JobsModal,
  WebinarModal,
  NinjaAssistantWidget,
} from './components/Modals';
import { WORKING_PRO_COURSES, COLLEGE_COURSES } from './data/codingNinjasData';

export default function App() {
  const [proFilter, setProFilter] = useState('Popular');
  const [collegeFilter, setCollegeFilter] = useState('Popular');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [jobsOpen, setJobsOpen] = useState(false);
  const [webinarCourse, setWebinarCourse] = useState(null);
  const [showStickyMobileCTA, setShowStickyMobileCTA] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyMobileCTA(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectTrack = (categoryId, trackName) => {
    if (categoryId === 'working-professionals') {
      setProFilter(trackName);
      const el = document.getElementById('working-professionals-track');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setCollegeFilter(trackName);
      const el = document.getElementById('college-students-track');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCourseByTitle = (title) => {
    const all = [...WORKING_PRO_COURSES, ...COLLEGE_COURSES];
    const match =
      all.find((c) =>
        title.toLowerCase().includes(c.title.toLowerCase().slice(0, 24))
      ) || all[0];
    setSelectedCourse(match);
  };

  const scrollToHeroForm = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCourses = () => {
    document
      .getElementById('explore-course-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar
        onSelectTrack={handleSelectTrack}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onOpenCourse={(course) => setSelectedCourse(course)}
          onOpenWebinar={(course) => setWebinarCourse(course)}
        />

        <ExploreCourses
          proFilter={proFilter}
          setProFilter={setProFilter}
          collegeFilter={collegeFilter}
          setCollegeFilter={setCollegeFilter}
          onSelectCourse={(course) => setSelectedCourse(course)}
        />

        <BuildWithAISection onPlayVideo={(video) => setActiveVideo(video)} />

        <NextGenLearningSection />

        <OutcomesSection onOpenJobs={() => setJobsOpen(true)} />

        <TestimonialsSection onPlayVideo={(video) => setActiveVideo(video)} />

        <TenXClubSection />

        <TransformBanner />

        <NewsAndTrustSection />
      </main>

      <Footer onOpenCourseByTitle={handleOpenCourseByTitle} />

      {/* Mobile Sticky Bottom CTA (matches Coding Ninjas mobile bar) */}
      {showStickyMobileCTA && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#141414]/95 backdrop-blur border-t border-[#26262a] p-3">
          <button
            type="button"
            onClick={scrollToHeroForm}
            className="w-full bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
          >
            Find your course
          </button>
        </div>
      )}

      {/* Floating Ninja Assistant */}
      <NinjaAssistantWidget onExploreClick={scrollToCourses} />

      {/* Modals */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onBookCallback={(course) => {
          setSelectedCourse(null);
          setWebinarCourse(course);
        }}
      />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      <JobsModal open={jobsOpen} onClose={() => setJobsOpen(false)} />
      <WebinarModal
        course={webinarCourse}
        onClose={() => setWebinarCourse(null)}
      />
    </div>
  );
}
