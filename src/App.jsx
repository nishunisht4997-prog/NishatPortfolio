import { useEffect, useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import Navbar from "./components/Layout/Navigation/Navbar";
import Footer from "./components/Layout/Navigation/Footer";
import ScrollToTop from "./components/Layout/Utilities/ScrollToTop";
import Preloader from "./components/Layout/Utilities/Preloader";
import MobilePreloader from "./components/Layout/Mobile/MobilePreloader";
import MobileSafeSection from "./components/Layout/Mobile/MobileSafeSection";

// Only Home loaded immediately for faster initial render
import Home from "./components/Home/Home";

// Lazy load everything else
const About = lazy(() => import("./components/About/About"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Services = lazy(() => import("./components/Services/Services"));
const Resume = lazy(() => import("./components/Resume/Resume"));
const TechStack = lazy(() => import("./components/TechStack/TechStack"));
const Contact = lazy(() => import("./components/Contact/Contact"));

function App() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  const handleSelectPackage = (packageLabel) => {
    setSelectedPackage(packageLabel);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      window.scrollTo({ top: contactEl.offsetTop - 80, behavior: "smooth" });
    }
  };

  useEffect(() => {
    // Detect mobile device
    const checkMobile = () => {
      const mobile =
        window.innerWidth < 768 ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        );
      setIsMobile(mobile);
      return mobile;
    };

    const mobile = checkMobile();

    // Ultra-fast loading for mobile devices
    const loadTime = mobile ? 150 : 500; // Extremely fast on mobile

    const timer = setTimeout(() => {
      setLoading(false);
    }, loadTime);

    const handleResize = () => checkMobile();
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Lightweight fallback for mobile
  const FastFallback = ({ message = "Loading..." }) => (
    <div className="py-4 flex items-center justify-center min-h-[30vh]">
      <div className="text-center">
        <div className="w-5 h-5 border-2 border-purple-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-1"></div>
        <p className="text-slate-500 text-xs">{message}</p>
      </div>
    </div>
  );

  return (
    <ErrorBoundary fallbackMessage="Something went wrong. Please refresh the page.">
      <Router>
        <div className="App min-h-screen relative">
          {/* Global Background - 3D Purple & White Lavender Canvas */}
          <div className="fixed inset-0 bg-[#faf8ff]">
            <div className="absolute inset-0 w-full h-full">
              {/* Soft radial purple glow at top */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_-15%,rgba(124,58,237,0.12),transparent)]"></div>

              {/* Ambient lavender & amethyst glows (pure radial-gradient, zero blur lag) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 25% 15%, rgba(139,92,246,0.08), transparent 45%), radial-gradient(circle at 75% 85%, rgba(168,85,247,0.08), transparent 45%)",
                }}
              ></div>

              {/* Crisp subtle lavender grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(124,58,237,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.035)_1px,transparent_1px)] bg-[size:72px_72px]"></div>
            </div>
          </div>

          {/* Content with relative positioning */}
          <div className="relative z-10 text-slate-900">
            {loading ? (
              isMobile ? (
                <MobilePreloader />
              ) : (
                <Preloader />
              )
            ) : (
              <>
                <Navbar />
                <main className="relative pb-20 lg:pb-0">
                  <ScrollToTop />
                  <ErrorBoundary fallbackMessage="There was an error loading the page content.">
                    <Routes>
                      {/* Main Portfolio Page - Mobile Optimized */}
                      <Route
                        path="/"
                        element={
                          <>
                            {/* Home section - always priority */}
                            <MobileSafeSection id="home" priority={true}>
                              <Home />
                            </MobileSafeSection>

                            {/* About section - lazy load with intersection observer */}
                            <MobileSafeSection
                              id="about"
                              fallback={
                                <FastFallback message="Loading about..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading about..." />
                                }
                              >
                                <About />
                              </Suspense>
                            </MobileSafeSection>

                            {/* Projects section */}
                            <MobileSafeSection
                              id="projects"
                              fallback={
                                <FastFallback message="Loading projects..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading projects..." />
                                }
                              >
                                <Projects />
                              </Suspense>
                            </MobileSafeSection>

                            {/* Freelance Services & Pricing section */}
                            <MobileSafeSection
                              id="services"
                              fallback={
                                <FastFallback message="Loading services & pricing..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading services & pricing..." />
                                }
                              >
                                <Services onSelectPackage={handleSelectPackage} />
                              </Suspense>
                            </MobileSafeSection>

                            {/* Tech Stack section */}
                            <MobileSafeSection
                              id="tech-stack"
                              fallback={
                                <FastFallback message="Loading tech stack..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading tech stack..." />
                                }
                              >
                                <TechStack />
                              </Suspense>
                            </MobileSafeSection>

                            {/* Resume section */}
                            <MobileSafeSection
                              id="resume"
                              fallback={
                                <FastFallback message="Loading resume..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading resume..." />
                                }
                              >
                                <Resume />
                              </Suspense>
                            </MobileSafeSection>

                            {/* Contact section */}
                            <MobileSafeSection
                              id="contact"
                              fallback={
                                <FastFallback message="Loading contact..." />
                              }
                            >
                              <Suspense
                                fallback={
                                  <FastFallback message="Loading contact..." />
                                }
                              >
                                <Contact selectedPackage={selectedPackage} />
                              </Suspense>
                            </MobileSafeSection>
                          </>
                        }
                      />
                    </Routes>
                  </ErrorBoundary>
                </main>
                <Footer />
              </>
            )}
          </div>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
