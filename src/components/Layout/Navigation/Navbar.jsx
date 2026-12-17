import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaLaptopCode,
  FaFile,
  FaEnvelope,
  FaCogs,
  FaLinkedin,
  FaArrowRight,
  FaTags,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredItem, setHoveredItem] = useState(null);

  // Navigation items configuration
  const navItems = [
    { id: "home", label: "Home", icon: FaHome },
    { id: "about", label: "About", icon: FaUser },
    { id: "projects", label: "Projects", icon: FaLaptopCode },
    { id: "services", label: "Pricing", icon: FaTags },
    { id: "tech-stack", label: "Tech Stack", icon: FaCogs },
    { id: "resume", label: "Resume", icon: FaFile },
    { id: "contact", label: "Contact", icon: FaEnvelope },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);

      // Determine active section based on scroll position
      const sections = navItems.map(item => item.id);
      const sectionElements = sections.map((id) => document.getElementById(id));

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sectionElements[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyPress);
    window.addEventListener("resize", handleResize);
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyPress);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, navItems]);

  const scrollToSection = useCallback((sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop - 80;
          window.scrollTo({ top: offsetTop, behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }
    }
    setIsOpen(false);
  }, [location.pathname, navigate]);

  const handleMobileNavClick = useCallback((sectionId) => {
    setIsOpen(false);
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 150);
  }, [scrollToSection]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-2"
            : "py-4"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Main Navbar Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className={`relative flex items-center justify-between rounded-2xl transition-all duration-300 ${
              scrolled
                ? "bg-white/95 lg:bg-white/85 lg:backdrop-blur-xl border border-purple-100 shadow-[0_10px_28px_-10px_rgba(124,58,237,0.18)] px-4 sm:px-6 py-2.5 sm:py-3"
                : "bg-transparent px-2 py-2"
            }`}
            layout
          >
            {/* Logo Section */}
            <motion.button
              onClick={() => scrollToSection("home")}
              className="relative flex items-center gap-3 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Animated Logo Container */}
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-violet-500/40 to-purple-500/30 rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div className="relative w-11 h-11 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl border border-purple-300/40 shadow-md shadow-purple-500/20 flex items-center justify-center overflow-hidden">
                  <img 
                    src="/logo-bg.png" 
                    alt="Nishat Anjum Logo" 
                    className="w-8 h-8 object-contain"
                  />
                </div>
              </div>
              
              {/* Brand Name */}
              <div className="text-left">
                <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-slate-900 via-violet-800 to-purple-700 bg-clip-text text-transparent block leading-tight">
                  Nishat Anjum
                </span>
                <span className="text-violet-600 font-mono text-[10px] sm:text-xs block font-semibold">Full-Stack &amp; Freelance</span>
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center">
              {/* Nav Pills Container */}
              <div className="relative flex items-center gap-1 p-1.5 bg-white/85 backdrop-blur-xl rounded-2xl border border-purple-100 shadow-sm shadow-purple-500/10">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                      activeSection === item.id
                        ? "text-white font-semibold"
                        : "text-slate-600 hover:text-violet-700"
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Active Background */}
                    {activeSection === item.id && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-xl shadow-md shadow-purple-500/25"
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    
                    {/* Hover Background */}
                    {hoveredItem === item.id && activeSection !== item.id && (
                      <motion.div
                        className="absolute inset-0 bg-purple-50 rounded-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </nav>

            {/* Desktop Right Section */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Social Links */}
              <div className="flex items-center gap-2 mr-1">
                <motion.a
                  href="https://www.linkedin.com/in/nishat-a-a10668206?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/90 border border-purple-100 flex items-center justify-center text-slate-600 hover:text-violet-700 hover:border-purple-300 shadow-sm transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaLinkedin className="w-5 h-5" />
                </motion.a>
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={() => scrollToSection("contact")}
                className="group relative px-5 py-2.5 rounded-xl font-bold text-sm overflow-hidden shadow-md shadow-purple-500/25 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Button Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 transition-all duration-300" />
                
                <span className="relative z-10 flex items-center gap-2 text-white font-semibold">
                  Hire / Talk
                  <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm border border-purple-200 flex items-center justify-center text-violet-700 hover:bg-purple-50 transition-colors duration-300 shadow-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaTimes className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaBars className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white/95 backdrop-blur-xl border-l border-purple-100 z-50 lg:hidden overflow-y-auto shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-6 border-b border-purple-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center shadow-md shadow-purple-500/20">
                    <img 
                      src="/logo-bg.png" 
                      alt="Logo" 
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-lg font-bold text-slate-900">Menu</span>
                    <p className="text-xs text-slate-500">Navigate to sections</p>
                  </div>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-violet-700 hover:bg-purple-100 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaTimes className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Navigation Links */}
              <div className="p-4 space-y-2 pb-28">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => handleMobileNavClick(item.id)}
                    className={`group w-full flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-300 ${
                      activeSection === item.id
                        ? "bg-purple-50 border border-purple-200"
                        : "hover:bg-purple-50/50 border border-transparent"
                    }`}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Icon */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      activeSection === item.id
                        ? "bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-md shadow-purple-500/25"
                        : "bg-purple-50 text-violet-600 group-hover:bg-violet-100"
                    }`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    
                    {/* Label */}
                    <div className="flex-1 text-left">
                      <span className={`font-semibold transition-colors duration-300 ${
                        activeSection === item.id ? "text-violet-800" : "text-slate-700 group-hover:text-violet-700"
                      }`}>
                        {item.label}
                      </span>
                      {activeSection === item.id && (
                        <span className="block text-xs text-violet-600 mt-0.5">Current section</span>
                      )}
                    </div>

                    {/* Arrow */}
                    <FaArrowRight className={`w-4 h-4 transition-all duration-300 ${
                      activeSection === item.id
                        ? "text-violet-600"
                        : "text-slate-400 group-hover:text-violet-600 group-hover:translate-x-1"
                    }`} />
                  </motion.button>
                ))}
              </div>

              {/* Social Links */}
              <div className="fixed bottom-0 right-0 w-full max-w-sm p-5 border-t border-purple-100 bg-white/95 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <motion.a
                    href="https://www.linkedin.com/in/nishat-a-a10668206?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-md shadow-purple-500/20 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaLinkedin className="w-5 h-5" />
                    <span className="text-sm font-medium">LinkedIn</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Native-App Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-purple-100 shadow-[0_-8px_25px_-8px_rgba(124,58,237,0.15)] px-2 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          {navItems
            .filter((item) =>
              ["home", "about", "projects", "services", "contact"].includes(item.id)
            )
            .map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors duration-200 cursor-pointer active:scale-95 ${
                    isActive
                      ? "text-violet-700 bg-purple-50 font-semibold"
                      : "text-slate-500 hover:text-violet-600"
                  }`}
                >
                  <Icon
                    className={`text-base mb-0.5 ${
                      isActive ? "text-violet-700" : "text-slate-500"
                    }`}
                  />
                  <span className="text-[10px] leading-none tracking-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
