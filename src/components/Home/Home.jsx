import { useEffect, useRef } from "react";
import ThreeBackground from "./ThreeBackground";
import PurpleCrystal3D from "./PurpleCrystal3D";
import { FaArrowRight, FaBriefcase, FaFileDownload, FaStar } from "react-icons/fa";
import gsap from "gsap";

function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-hero-elem",
        { y: 28, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      gsap.to(".hero-float-left", {
        y: -8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-right", {
        y: 8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[88vh] flex items-center justify-center section-padding pt-28 pb-16 overflow-hidden"
    >
      {/* Silky Translucent 3D Purple Glass Ribbons */}
      <ThreeBackground />

      {/* Subtle Soft Lavender Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-purple-300/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-4">
        <div className="relative flex flex-col items-center justify-center text-center">
          {/* LEFT FLOATING 3D FROSTED-GLASS CARD (Option 1 Exact Layout) */}
          <div className="gsap-hero-elem hero-float-left hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-52 p-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-purple-100/90 shadow-[0_20px_45px_-12px_rgba(124,58,237,0.2)] text-left">
            <div className="flex items-center justify-between mb-1">
              <span className="text-2xl font-extrabold text-slate-900">5 Live</span>
              <span className="w-3 h-3 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium mb-2.5">
              Production Platforms
            </p>
            {/* Sleek Purple Sparkline Curve */}
            <svg viewBox="0 0 140 36" className="w-full h-8 mb-2 overflow-visible">
              <defs>
                <linearGradient id="purpleWaveGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#6d28d9" />
                </linearGradient>
              </defs>
              <path
                d="M 2 28 Q 28 24, 46 16 T 90 18 T 138 6"
                fill="none"
                stroke="url(#purpleWaveGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="138" cy="6" r="3" fill="#7c3aed" />
            </svg>
            <div className="text-[10px] font-mono text-violet-700 font-semibold">
              Active • geinca.com &amp; +4
            </div>
          </div>

          {/* RIGHT FLOATING 3D FROSTED-GLASS CARD + TECH PILLS (Option 1 Exact Layout) */}
          <div className="gsap-hero-elem hero-float-right hidden lg:flex flex-col items-end gap-3 absolute right-0 top-1/2 -translate-y-1/2">
            <div className="w-56 p-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-purple-100/90 shadow-[0_20px_45px_-12px_rgba(124,58,237,0.2)] text-left">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xl font-extrabold text-slate-900">Full-Stack</span>
                <FaStar className="text-violet-600 text-sm" />
              </div>
              <p className="text-[11px] text-slate-500 font-medium mb-2.5">
                Geinca Tech • Freelance
              </p>
              <div className="pt-2 border-t border-purple-100 text-[11px] font-semibold text-violet-700">
                Available for Client Projects
              </div>
            </div>

            {/* Floating Frosted-Glass Tech Pills */}
            <div className="grid grid-cols-2 gap-2">
              {["React.js", "Next.js", "Node.js", "PHP & MySQL"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-purple-100 shadow-sm text-[11px] font-semibold text-slate-700 text-center"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CENTER HERO CONTENT (Option 1 Exact Composition) */}
          <div className="max-w-2xl mx-auto">
            {/* 3D Faceted Purple Crystal Above Headline */}
            <div className="gsap-hero-elem mb-2">
              <PurpleCrystal3D />
            </div>

            {/* Subtle Dual-Status Pill */}
            <div className="gsap-hero-elem flex justify-center mb-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50/90 border border-purple-200/80 text-violet-700 text-[11px] font-semibold tracking-wide shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
                Full-Stack Developer @ Geinca Tech • Open for Freelance
              </span>
            </div>

            {/* Crisp Headline */}
            <h1 className="gsap-hero-elem text-3xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-4">
              Nishat Anjum – Full-Stack{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Developer &amp; Freelancer
              </span>
            </h1>

            {/* Clean Concise Subtitle */}
            <p className="gsap-hero-elem text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-8">
              Building high-performance, scalable websites, web applications, and bespoke custom software solutions for businesses and global clients.
            </p>

            {/* Clean Pill CTA Buttons */}
            <div className="gsap-hero-elem flex flex-wrap justify-center items-center gap-3">
              <button
                onClick={() => handleScrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 shadow-[0_12px_28px_-6px_rgba(124,58,237,0.45)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>View Projects</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleScrollTo("services")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-800 bg-white/90 hover:bg-purple-50 border border-purple-200 hover:border-violet-400 shadow-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <FaBriefcase className="text-violet-600 text-xs" />
                <span>Freelance &amp; Pricing</span>
              </button>

              <a
                href="/documents/Nishat Anjum Resume.pdf"
                download="Nishat Anjum Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-slate-700 bg-white/80 hover:bg-white border border-purple-100 hover:border-purple-300 shadow-xs transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaFileDownload className="text-violet-600 text-xs" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Mobile-only compact floating summary cards */}
            <div className="gsap-hero-elem grid grid-cols-2 gap-3 mt-8 lg:hidden">
              <div className="p-3.5 rounded-2xl bg-white/85 border border-purple-100 shadow-sm text-left">
                <div className="text-lg font-extrabold text-slate-900">5 Live</div>
                <div className="text-[11px] text-slate-500">Production Platforms</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/85 border border-purple-100 shadow-sm text-left">
                <div className="text-lg font-extrabold text-violet-700">Full-Stack</div>
                <div className="text-[11px] text-slate-500">Geinca Tech &amp; Freelance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
