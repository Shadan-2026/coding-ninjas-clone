import React, { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  GraduationCap,
  FileBadge,
  Phone,
  Mail,
} from 'lucide-react';
import { CodingNinjasLogo } from './BrandLogo';
import { NAV_CATEGORIES } from '../data/codingNinjasData';

export default function Navbar({ onSelectTrack, onOpenLogin }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordions, setOpenAccordions] = useState({
    'working-professionals': true,
    'college-students': true,
  });
  const [desktopDropdown, setDesktopDropdown] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTrackClick = (categoryId, trackName) => {
    setDrawerOpen(false);
    setDesktopDropdown(null);
    onSelectTrack(categoryId, trackName);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#141414]/95 backdrop-blur-md border-b border-[#242424]">
        <div className="max-w-[1040px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Left: Brand Logo + Desktop Nav */}
          <div className="flex items-center gap-8">
            <a
              href="#top"
              className="focus:outline-none"
              aria-label="Coding Ninjas Home"
            >
              <CodingNinjasLogo />
            </a>

            {/* Desktop Dropdown Triggers */}
            <nav className="hidden lg:flex items-center gap-2">
              {NAV_CATEGORIES.map((cat) => {
                const isOpen = desktopDropdown === cat.id;
                return (
                  <div
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdown(cat.id)}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopDropdown(isOpen ? null : cat.id)
                      }
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[15px] font-bold text-white/90 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span>{cat.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-white/70 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-50">
                        <div className="bg-[#18181b] border border-[#2d2d2d] rounded-xl shadow-2xl p-2">
                          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#838485]">
                            Domains & Programs
                          </div>
                          {cat.tracks.map((track) => (
                            <button
                              key={track.name}
                              type="button"
                              onClick={() =>
                                handleTrackClick(cat.id, track.slug)
                              }
                              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-white/90 hover:text-white hover:bg-[#fa7328]/15 transition-colors text-left cursor-pointer"
                            >
                              <span>{track.name}</span>
                              <ChevronRight className="w-4 h-4 text-[#fa7328]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <a
                href="#tenx-club"
                className="px-3 py-2 rounded-lg text-[15px] font-bold text-white/85 hover:text-white hover:bg-white/5 transition-colors"
              >
                10X Club
              </a>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Desktop Login Button */}
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden lg:inline-flex items-center justify-center bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer shadow-lg shadow-[#fa7328]/20"
            >
              Login
            </button>

            {/* Mobile/Tablet Courses Button (matches exact screenshot) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <span>Courses</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Drawer Courses Menu (matching step_88_shot_1.png) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center">
          <div className="w-full max-w-[540px] bg-[#141414] h-full flex flex-col border-x border-[#242424] animate-in fade-in duration-150">
            {/* Drawer Header */}
            <div className="px-5 h-16 flex items-center justify-between border-b border-[#242424] shrink-0">
              <CodingNinjasLogo />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close courses menu"
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
              {NAV_CATEGORIES.map((cat) => {
                const isExpanded = !!openAccordions[cat.id];
                return (
                  <div key={cat.id} className="space-y-2">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(cat.id)}
                      className="w-full flex items-center justify-between py-2 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#1f1f22] border border-[#2f2f34] flex items-center justify-center text-white/80">
                          {cat.icon === 'graduation' ? (
                            <GraduationCap className="w-5 h-5" />
                          ) : (
                            <FileBadge className="w-5 h-5" />
                          )}
                        </div>
                        <span className="text-[16px] font-bold text-white">
                          {cat.title}
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-white/80" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-white/80" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="pl-[54px] space-y-1">
                        {cat.tracks.map((track) => (
                          <button
                            key={track.name}
                            type="button"
                            onClick={() =>
                              handleTrackClick(cat.id, track.slug)
                            }
                            className="w-full flex items-center justify-between py-3 text-[15px] font-medium text-[#d1d1d4] hover:text-white transition-colors text-left cursor-pointer"
                          >
                            <span>{track.name}</span>
                            <ChevronRight className="w-4 h-4 text-white/70" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Divider + Contact Links */}
              <div className="border-t border-[#2d2d2d] pt-5 space-y-3.5 text-sm text-[#adadae]">
                <a
                  href="tel:18001233598"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-white/60" />
                  <span>Call us at 1800-123-3598</span>
                </a>
                <a
                  href="mailto:contact@codingninjas.com"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-white/60" />
                  <span>contact@codingninjas.com</span>
                </a>
              </div>
            </div>

            {/* Bottom Fixed Login Button */}
            <div className="p-5 border-t border-[#242424] bg-[#141414] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenLogin();
                }}
                className="w-full bg-[#fa7328] hover:bg-[#f96b24] text-white font-bold text-[15px] py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
