import { useState, useMemo, useCallback } from "react";
import {
  FaExternalLinkAlt,
  FaStar,
  FaLock,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { useProjects, getProjectCategories } from "../../hooks/useProjects";
import SEOHead from "../SEO/SEOHead";
import { SEO_CONFIGS } from "../SEO/seoConfigs";
import { motion, AnimatePresence } from "framer-motion";

function Projects() {
  const [filter, setFilter] = useState("all");
  const {
    projects = [],
    loading,
    error,
    filteredProjects = [],
  } = useProjects(filter);

  const categories = useMemo(
    () => getProjectCategories(Array.isArray(projects) ? projects : []),
    [projects]
  );

  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, []);

  if (loading) {
    return (
      <section className="section-padding py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-48 h-10 bg-purple-100 rounded-xl mx-auto mb-4 animate-pulse" />
            <div className="w-96 h-6 bg-purple-50 rounded-lg mx-auto animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-padding py-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-xl mb-4">Error loading projects</p>
          <p className="text-slate-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEOHead {...SEO_CONFIGS.projects} />
      <section className="section-padding py-14 sm:py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-8 sm:mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-violet-700 text-[11px] sm:text-xs font-semibold tracking-wider uppercase mb-2.5 shadow-sm">
              <HiSparkles />
              <span>Production Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Featured{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2.5">
              Commercial E-Commerce platforms, Healthcare portals, SaaS ERPs, and Interactive Ed-Tech applications.
            </p>
          </motion.div>

          {/* Filter Tabs (Horizontal Scrollable App Bar on Mobile) */}
          <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-14 overflow-x-auto no-scrollbar pb-1 sm:pb-0 -mx-1 px-1">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => handleFilterChange(category.value)}
                className={`shrink-0 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl text-xs md:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 sm:gap-2 cursor-pointer active:scale-95 ${
                  filter === category.value
                    ? "bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white font-semibold shadow-md shadow-purple-500/25"
                    : "bg-white text-slate-600 hover:text-violet-700 hover:bg-purple-50 border border-purple-100 shadow-xs"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] sm:text-[11px] ${
                    filter === category.value
                      ? "bg-white/20 text-white font-bold"
                      : "bg-purple-50 text-violet-700"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Projects List with 3D White & Purple macOS Mockup Cards */}
          <div className="space-y-5 sm:space-y-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </AnimatePresence>
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-slate-500">No projects found in this category</p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}

// 3D macOS Browser Frame Project Card (Option 3 Style)
function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Subtle 3D perspective tilt on desktop
    if (window.innerWidth >= 1024) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      setTilt({
        rotateX: ((y - centerY) / centerY) * -2.2,
        rotateY: ((x - centerX) / centerX) * 2.2,
      });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const cleanDomain = useMemo(() => {
    if (!project.demoUrl) return "localhost";
    try {
      const url = new URL(project.demoUrl);
      return url.hostname.replace("www.", "");
    } catch {
      return project.demoUrl;
    }
  }, [project.demoUrl]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 25, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1200px",
      }}
      className="group relative"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.25s ease-out",
        }}
        className={`relative rounded-2xl sm:rounded-3xl border bg-white sm:bg-white/90 sm:backdrop-blur-xl overflow-hidden transition-all duration-300 active:scale-[0.99] ${
          project.featured
            ? "border-purple-200/90 hover:border-violet-400 shadow-[0_20px_50px_-15px_rgba(124,58,237,0.18)] hover:shadow-[0_28px_60px_-12px_rgba(124,58,237,0.28)]"
            : "border-purple-100 hover:border-purple-300 shadow-[0_14px_35px_-14px_rgba(124,58,237,0.1)] hover:shadow-[0_22px_50px_-12px_rgba(124,58,237,0.2)]"
        }`}
      >
        {/* Interactive Purple Spotlight Gradient */}
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{
            background: `radial-gradient(460px circle at ${mousePos.x}px ${mousePos.y}px, rgba(124, 58, 237, 0.08), transparent 60%)`,
          }}
        />

        {/* macOS Browser Header Bar */}
        <div className="px-3.5 py-2 sm:px-4 sm:py-2.5 bg-purple-50/70 border-b border-purple-100 flex items-center justify-between gap-2 text-xs relative z-20">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-400 inline-block"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 inline-block"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400 inline-block"></span>
          </div>

          <div className="flex-1 max-w-md mx-auto hidden sm:flex items-center justify-center gap-2 px-3 py-1 rounded-lg bg-white border border-purple-100 text-slate-600 font-mono text-[11px] shadow-xs">
            <FaLock className="text-violet-600 text-[10px]" />
            <span className="truncate">{cleanDomain}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600"></span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-violet-700 font-mono uppercase tracking-wider">
              Live
            </span>
          </div>
        </div>

        {/* Card Content Grid (Compact on Mobile) */}
        <div className="flex flex-col lg:flex-row relative z-20">
          {/* Visual Preview Section */}
          <div className="lg:w-[380px] xl:w-[420px] flex-shrink-0 relative bg-gradient-to-br from-purple-50/60 to-white flex items-center justify-center p-2.5 sm:p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-purple-100">
            <div className="w-full aspect-[16/9] sm:aspect-[16/10] max-h-44 sm:max-h-56 lg:max-h-none rounded-2xl overflow-hidden border border-purple-200/80 bg-white relative flex items-center justify-center group-hover:border-violet-400 transition-colors shadow-md shadow-purple-500/10">
              {!imageError && project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  onError={() => setImageError(true)}
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-purple-50/50">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-xl font-bold text-white mb-1.5 shadow-md">
                    {project.title.charAt(0)}
                  </div>
                  <span className="text-xs font-mono text-slate-600 line-clamp-1">
                    {cleanDomain}
                  </span>
                </div>
              )}

              {project.featured && (
                <div className="absolute top-2 right-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[10px] font-bold shadow-md">
                    <FaStar className="w-2.5 h-2.5 text-amber-300" />
                    Featured
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex-1 p-3.5 sm:p-5 md:p-6 lg:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[10px] sm:text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-purple-50 border border-purple-200 text-violet-700 uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="text-slate-400 text-xs sm:hidden font-mono truncate max-w-[170px]">
                  {cleanDomain}
                </span>
              </div>

              <h3 className="text-base sm:text-xl md:text-2xl font-bold text-slate-900 mb-1.5 sm:mb-2 group-hover:text-violet-700 transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed mb-3 sm:mb-4 line-clamp-2 md:line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Bottom Row: Tech Tags & Action Button */}
            <div className="flex items-center justify-between gap-2.5 pt-2.5 sm:pt-4 border-t border-purple-100">
              <div className="flex flex-wrap gap-1 sm:gap-1.5 max-w-[62%] sm:max-w-md">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 text-[10px] sm:text-xs font-medium bg-purple-50/80 text-violet-800 rounded-md border border-purple-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-purple-500/25 hover:scale-[1.03] transition-all duration-300 shrink-0"
                >
                  <span>Visit Live</span>
                  <FaExternalLinkAlt className="text-[10px] sm:text-xs" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default Projects;
