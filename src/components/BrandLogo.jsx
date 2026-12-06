import React from 'react';

export function NinjaIcon({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#FA7328" />
      <rect x="13" y="21" width="38" height="22" rx="11" fill="#FFFFFF" />
      <rect x="19" y="27" width="26" height="10" rx="5" fill="#141414" />
      <path d="M23 30.5L29 32.5L23 34V30.5Z" fill="#FFFFFF" />
      <path d="M41 30.5L35 32.5L41 34V30.5Z" fill="#FFFFFF" />
    </svg>
  );
}

export function CodingNinjasLogo({ compact = false, subtitle = '' }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <NinjaIcon size={compact ? 26 : 30} />
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline text-[19px] tracking-tight">
          <span className="font-extrabold text-white">coding</span>
          <span className="font-normal text-white/90">ninjas</span>
        </div>
        {subtitle && (
          <span className="text-[11px] font-semibold text-white/75 tracking-wide mt-0.5 text-right">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export function Code360Logo() {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <NinjaIcon size={28} />
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline text-[19px] tracking-tight">
          <span className="font-extrabold text-[#fa7328]">code</span>
          <span className="font-bold text-white ml-0.5">360</span>
        </div>
        <span className="text-[10px] text-white/70 tracking-tight -mt-0.5">
          by <strong className="font-bold text-white/90">coding</strong>ninjas
        </span>
      </div>
    </div>
  );
}

export function PartnerBadge({ type }) {
  switch (type) {
    case 'ibm':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#1d1d1f] border border-[#2d2d2d] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-black tracking-wider text-[#4f9cf9]">IBM</span>
        </div>
      );
    case 'iitm':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#1f1815] border border-[#4a2b1d] flex items-center justify-center shrink-0">
          <span className="text-[9px] font-extrabold text-[#fb923c] leading-tight text-center">IITM</span>
        </div>
      );
    case 'iitmandi':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#18202c] border border-[#2d3b52] flex items-center justify-center shrink-0">
          <span className="text-[8px] font-extrabold text-[#f59e0b] leading-tight text-center">IIT<br />Mandi</span>
        </div>
      );
    case 'iitp':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#182032] border border-[#2c3a57] flex items-center justify-center shrink-0">
          <span className="text-[9px] font-extrabold text-[#60a5fa] leading-tight text-center">IITP</span>
        </div>
      );
    case 'iitg':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#1e242c] border border-[#343f4d] flex items-center justify-center shrink-0">
          <span className="text-[9px] font-extrabold text-[#93c5fd] leading-tight text-center">IITG</span>
        </div>
      );
    default:
      return (
        <div className="w-9 h-9 rounded-lg bg-[#1e1e20] border border-[#2d2d2d] flex items-center justify-center shrink-0">
          <NinjaIcon size={22} />
        </div>
      );
  }
}

export function CompanyWordmark({ style, size = 'md' }) {
  const scale = size === 'sm' ? 'text-sm' : 'text-lg md:text-xl';
  switch (style) {
    case 'google':
      return (
        <span className={`font-bold tracking-tight ${scale}`}>
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </span>
      );
    case 'swiggy':
      return (
        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#FC8019] tracking-wider text-sm md:text-base">
          <span className="inline-flex w-4 h-5 rounded-full bg-[#FC8019] text-black items-center justify-center text-[10px] font-black">
            S
          </span>
          SWIGGY
        </span>
      );
    case 'amazon':
      return (
        <span className="inline-flex flex-col items-center leading-none">
          <span className={`font-extrabold text-white tracking-tight ${scale}`}>amazon</span>
          <span className="w-10 h-1 border-b-2 border-[#FF9900] rounded-full -mt-0.5" />
        </span>
      );
    case 'netflix':
      return (
        <span className={`font-black text-[#E50914] tracking-widest ${scale}`}>
          NETFLIX
        </span>
      );
    case 'microsoft':
      return (
        <span className="inline-flex items-center gap-2 font-semibold text-white/90 text-sm md:text-base">
          <span className="grid grid-cols-2 gap-0.5 w-4 h-4">
            <span className="bg-[#F25022]" />
            <span className="bg-[#7FBA00]" />
            <span className="bg-[#00A4EF]" />
            <span className="bg-[#FFB900]" />
          </span>
          Microsoft
        </span>
      );
    case 'uber':
      return (
        <span className={`font-bold text-white tracking-tight ${scale}`}>
          Uber
        </span>
      );
    case 'zomato':
      return (
        <span className={`font-black italic text-[#E23744] tracking-tight ${scale}`}>
          zomato
        </span>
      );
    case 'goldman':
      return (
        <span className="font-serif font-bold text-white/90 leading-tight text-sm md:text-base text-center">
          Goldman<br />Sachs
        </span>
      );
    default:
      return <span className="font-bold text-white">{style}</span>;
  }
}
