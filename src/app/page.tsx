import CountdownTimer from "@/components/CountdownTimer";
import TeamCard from "@/components/TeamCard";
import ContactBox from "@/components/ContactBox";
import LogoImage from "@/components/LogoImage";

export default function Home() {
  return (
    <div className="grain relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* ── Background effects ───────────────────── */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_700px_500px_at_50%_25%,_rgba(249,115,22,0.08)_0%,_transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_500px_300px_at_50%_80%,_rgba(249,115,22,0.04)_0%,_transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
      </div>

      {/* ── Content ──────────────────────────────── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-6 text-center py-8 sm:py-12 md:py-16">
        {/* ─── Founder | Logo | Co-Founder ─── */}
        <div className="animate-fade-in-up mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-14 mb-5 sm:mb-6">
            {/* Founder — Left */}
            <TeamCard
              name="Gaggan Mottan"
              role="Founder"
              initials="GM"
              delay="delay-100"
              href="https://www.linkedin.com/in/gagan-mottan-37629940a/"
              nameHref="https://www.instagram.com/g_mottan0001/"
              src="/images/Founder.jpeg"
            />

            {/* Center — Logo */}
            <div className="flex flex-col items-center animate-fade-in-up shrink-0">
              <LogoImage />
              <span className="mt-1.5 sm:mt-2 text-base sm:text-xl md:text-2xl lg:text-3xl font-black tracking-tight text-white">
                G Techno
              </span>
            </div>

            {/* Co-Founder — Right */}
            <TeamCard
              name="Saksham Gupta"
              role="Co-Founder"
              initials="SG"
              delay="delay-200"
              href="https://www.linkedin.com/in/saksham-gupta-9125obito/"
              nameHref="https://www.instagram.com/_vibecoder/"
              src="/images/Co-Founder.jpeg"
            />
          </div>

          {/* "Launching On" */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-5">
            <div className="h-[1px] w-6 sm:w-8 bg-[#333]" />
            <span className="text-[#555] text-[9px] sm:text-[10px] md:text-xs font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase">
              Launching On
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[#333]" />
          </div>

          {/* Date */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.1]">
            26 January 2027
          </h1>
          <p className="mt-2 sm:mt-3 text-[#555] text-xs sm:text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Something big is coming. Stay tuned.
          </p>
        </div>

        {/* ─── Countdown Timer ─── */}
        <CountdownTimer />

        {/* ─── Contact Box ─── */}
        <div className="mt-8 sm:mt-12 md:mt-16">
          <ContactBox />
        </div>

        {/* ─── Bottom tag ─── */}
        <div className="animate-fade-in-up delay-700 mt-8 sm:mt-10 md:mt-14">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#111] border border-[#1f1f1f] rounded-full">
            <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse" />
            <span className="text-[#666] text-[10px] sm:text-xs md:text-sm font-medium">
              G Techno — Technology Redefined
            </span>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-[#222] to-transparent" />
    </div>
  );
}
