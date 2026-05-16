"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import GtechnoLogo from "./GtechnoLogo";

function SocialPopup({ onClose }: { onClose: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-5"
      onClick={(e) => {
        if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
          onClose();
        }
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Card */}
      <div
        ref={cardRef}
        className="animate-popup-in relative w-[min(92vw,360px)] bg-[#141414] border border-[#252525] rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Top accent bar */}
        <div className="h-[3px] bg-gradient-to-r from-brand-600 via-brand-500 to-brand-400" />

        <div className="p-6 sm:p-7">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-[18px] right-[18px] w-8 h-8 flex items-center justify-center rounded-full bg-[#1c1c1c] text-[#666] hover:text-white hover:bg-[#2a2a2a] transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Title */}
          <h3 className="text-white font-bold text-[15px] sm:text-base mb-5">
            Also Contact Us At
          </h3>

          {/* Social Links */}
          <div className="flex flex-col gap-3">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/gtechnoai/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 px-4 py-[14px] bg-[#0c0c0c] border border-[#1e1e1e] hover:border-[#383838] rounded-xl transition-all group"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#dc2743] rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-[18px] h-[18px] text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </div>
              <span className="text-[#ccc] font-semibold text-[14px] flex-1 group-hover:text-white transition-colors">
                Instagram
              </span>
              <svg className="w-[14px] h-[14px] text-[#444] group-hover:text-brand-500 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/g-techno-ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 px-4 py-[14px] bg-[#0c0c0c] border border-[#1e1e1e] hover:border-[#383838] rounded-xl transition-all group"
            >
              <div className="w-9 h-9 bg-[#0A66C2] rounded-lg flex items-center justify-center shrink-0">
                <svg className="w-[18px] h-[18px] text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <span className="text-[#ccc] font-semibold text-[14px] flex-1 group-hover:text-white transition-colors">
                LinkedIn
              </span>
              <svg className="w-[14px] h-[14px] text-[#444] group-hover:text-brand-500 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function LogoImage() {
  const [imgError, setImgError] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setPopupOpen(true)}
        className="cursor-pointer group relative"
        aria-label="Contact G Techno"
      >
        <div className="absolute -inset-2 rounded-xl bg-brand-500/0 group-hover:bg-brand-500/10 transition-all duration-300" />
        {imgError ? (
          <GtechnoLogo size={48} />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/images/logo.jpeg"
            alt="G Techno Logo"
            className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl object-contain"
            onError={() => setImgError(true)}
          />
        )}
      </button>

      {popupOpen && <SocialPopup onClose={() => setPopupOpen(false)} />}
    </>
  );
}
