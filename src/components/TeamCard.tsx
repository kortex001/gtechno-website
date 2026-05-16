/**
 * Circle photo card for Founder / Co-Founder.
 *
 * Image files go in:
 *   public/images/Founder.jpeg
 *   public/images/Co-Founder.jpeg
 */

"use client";

import { useState } from "react";

interface TeamCardProps {
  src?: string;
  name: string;
  role: string;
  initials: string;
  delay?: string;
  href?: string;
  nameHref?: string;
}

export default function TeamCard({
  src,
  name,
  role,
  initials,
  delay = "",
  href,
  nameHref,
}: TeamCardProps) {
  const [imgError, setImgError] = useState(false);

  const instagramIcon = (
    <svg
      className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#555] group-hover/name:text-brand-400 transition-colors shrink-0"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );

  const linkedinIcon = (
    <svg
      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-brand-400 group-hover/link:text-white transition-colors shrink-0"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );

  const showImage = src && !imgError;

  return (
    <div
      className={`flex flex-col items-center animate-fade-in-up ${delay} min-w-0`}
    >
      {/* Glowing ring + photo circle */}
      <div className="relative group">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-500/40 via-brand-500/10 to-transparent blur-sm group-hover:from-brand-500/60 transition-all duration-500" />

        {/* Border ring — responsive sizes */}
        <div className="relative w-[56px] h-[56px] sm:w-[76px] sm:h-[76px] md:w-[96px] md:h-[96px] rounded-full p-[2px] bg-gradient-to-br from-brand-500 via-brand-400 to-brand-600">
          <div className="w-full h-full rounded-full overflow-hidden bg-[#1a1a1a] flex items-center justify-center">
            {showImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={src}
                alt={name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#222] to-[#111] flex items-center justify-center">
                <span className="text-base sm:text-xl md:text-2xl font-black text-brand-500/80">
                  {initials}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Verified badge */}
        <div className="absolute -bottom-0.5 right-0 w-4 h-4 sm:w-5 sm:h-5 bg-brand-500 rounded-full border-[2px] border-[#0a0a0a] flex items-center justify-center z-10">
          <svg
            className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Name */}
      {nameHref ? (
        <a
          href={nameHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 sm:mt-3 inline-flex items-center gap-1 text-white font-bold text-[11px] sm:text-sm tracking-tight hover:text-brand-400 transition-colors group/name text-center leading-tight"
        >
          <span className="truncate max-w-[80px] sm:max-w-none">{name}</span>
          {instagramIcon}
        </a>
      ) : (
        <h3 className="mt-2 sm:mt-3 text-white font-bold text-[11px] sm:text-sm tracking-tight text-center leading-tight truncate max-w-[80px] sm:max-w-none">
          {name}
        </h3>
      )}

      {/* Role */}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 sm:gap-1 text-brand-500 hover:text-brand-400 transition-colors group/link text-[8px] sm:text-[10px] md:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em]"
        >
          {role}
          {linkedinIcon}
        </a>
      ) : (
        <p className="text-brand-500 text-[8px] sm:text-[10px] md:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em]">
          {role}
        </p>
      )}
    </div>
  );
}
