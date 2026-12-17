import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle,
  FaArrowRight,
  FaGlobe,
  FaLaptopCode,
  FaShieldAlt,
  FaPlusCircle,
  FaStar,
  FaGem,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

const WEBSITE_PACKAGES = [
  {
    code: "01",
    name: "Basic Landing Page",
    price: "₹5,000 – ₹7,000",
    subtitle: "Suitable for small businesses, startups and individuals.",
    popular: false,
    badge: null,
    features: [
      "Single-page responsive website",
      "Modern and professional UI design",
      "Home, About, Services and Contact sections",
      "WhatsApp and social media integration",
      "Contact information display",
      "Basic SEO setup",
      "Mobile and desktop compatibility",
    ],
  },
  {
    code: "02",
    name: "Standard Business Website",
    price: "₹8,000 – ₹10,000",
    subtitle: "Suitable for growing businesses and service providers.",
    popular: false,
    badge: null,
    features: [
      "5–6 professional website pages",
      "Custom UI/UX design",
      "Home, About, Services, Gallery and Contact pages",
      "Basic admin panel",
      "Email integration and contact form",
      "Email notifications and WhatsApp integration",
      "Responsive design and basic SEO optimization",
    ],
  },
  {
    code: "03",
    name: "Advanced Business Website",
    price: "₹13,000 – ₹18,000",
    subtitle: "Suitable for established businesses and professional organizations.",
    popular: true,
    badge: "6 Months Free Maintenance",
    features: [
      "8–12 custom-designed pages",
      "Advanced UI/UX design & dynamic admin dashboard",
      "Content management system (CMS)",
      "Service and gallery management",
      "Inquiry and lead management",
      "Email notifications & WhatsApp integration",
      "On-page SEO, performance optimization & deployment",
    ],
  },
  {
    code: "04",
    name: "Premium Custom Website",
    price: "₹20,000 – ₹25,000",
    subtitle: "Suitable for businesses requiring advanced functionality & custom solutions.",
    popular: false,
    badge: "1 Year Free Maintenance",
    features: [
      "10–15+ custom-designed pages",
      "Premium UI/UX & advanced admin dashboard",
      "User registration, login & role-based admin access",
      "Dynamic CMS & database integration",
      "Booking / appointment management (if required)",
      "Advanced search, filtering & email notifications",
      "Advanced SEO, security optimization & deployment",
    ],
  },
];

const WEBSITE_ADDONS = [
  { service: "Additional website page", price: "₹500 onwards" },
  { service: "Website maintenance (after free period)", price: "₹1,000 / month" },
  { service: "Booking system", price: "₹3,000 onwards" },
  { service: "Payment gateway integration", price: "₹2,000 onwards" },
  { service: "E-commerce functionality", price: "₹5,000 onwards" },
];

const SOFTWARE_PACKAGES = [
  {
    code: "01",
    name: "Basic Web App",
    price: "₹15,000 onwards",
    subtitle: "Single-purpose web application or basic business tool.",
    popular: false,
    badge: null,
    features: [
      "Single-purpose web application or internal tool",
      "Login and basic user access",
      "Core data entry and management",
      "Simple dashboard and essential reports",
      "Database setup and responsive interface",
    ],
  },
  {
    code: "02",
    name: "Standard Web App",
    price: "₹35,000 onwards",
    subtitle: "Multi-page application with admin dashboard & user roles.",
    popular: true,
    badge: "Most Popular",
    features: [
      "Multi-page application with admin dashboard",
      "User roles and permissions",
      "CRUD modules, search and filters",
      "Database integration and reporting",
      "Selected API integration and deployment support",
    ],
  },
  {
    code: "03",
    name: "Professional Software",
    price: "₹75,000 onwards",
    subtitle: "Advanced workflows, role-based tracking & analytics.",
    popular: false,
    badge: null,
    features: [
      "Advanced workflow & multiple functional modules",
      "Role-based access and activity tracking",
      "Advanced dashboards, reports and analytics",
      "Third-party API / payment integration as scoped",
      "Testing, security best practices & deployment",
    ],
  },
  {
    code: "04",
    name: "Enterprise Platform",
    price: "₹1,50,000 onwards",
    subtitle: "Large or complex multi-department custom business software.",
    popular: false,
    badge: "Full Automation",
    features: [
      "Multi-department / multi-branch workflows",
      "Multiple integrated modules & custom automation",
      "Advanced permissions, reporting & integrations",
      "Scalable architecture & structured handover",
      "Dedicated milestone planning & priority support",
    ],
  },
];

const SOFTWARE_SOLUTIONS = [
  "Custom Business Software",
  "CRM & Lead Management",
  "ERP & Operations Management",
  "Inventory & Stock Management",
  "Billing / Invoicing Systems",
  "Booking & Appointment Platforms",
  "School / Institute Management",
  "HR & Employee Management",
  "Admin Panels & Client Portals",
];

const SOFTWARE_ADDONS = [
  { service: "Additional module / feature", price: "₹5,000 onwards" },
  { service: "API integration (per integration)", price: "₹3,000 onwards" },
  { service: "Maintenance & support", price: "₹2,000–₹5,000 / month" },
  { service: "Hosting / domain / server", price: "As per actual cost" },
];

const DEFAULT_VISIBLE_FEATURES = 4;

function PackageDiamondCard({ pkg, activeTab, onSelectPackage }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = pkg.features.length > DEFAULT_VISIBLE_FEATURES;
  const visibleFeatures = expanded
    ? pkg.features
    : pkg.features.slice(0, DEFAULT_VISIBLE_FEATURES);

  return (
    <div className="w-[82vw] max-w-[305px] sm:w-[305px] shrink-0 snap-center sm:snap-start transform-gpu transition-transform duration-200 ease-out hover:-translate-y-1">
      {/* Outer Diamond-Cut Gradient Border */}
      <div
        className={`diamond-cut p-[1.5px] h-full ${
          pkg.popular
            ? "bg-gradient-to-br from-amber-300 via-violet-400 to-fuchsia-400 shadow-[0_18px_38px_-12px_rgba(124,58,237,0.42)]"
            : "bg-gradient-to-br from-purple-200 via-violet-200/70 to-purple-300/80 shadow-[0_12px_28px_-12px_rgba(124,58,237,0.16)]"
        }`}
      >
        {/* Inner Diamond-Cut Card Surface */}
        <div
          className={`diamond-cut relative p-5 h-full flex flex-col justify-between overflow-hidden ${
            pkg.popular
              ? "bg-gradient-to-b from-violet-700 via-purple-700 to-indigo-900 text-white"
              : "bg-white text-slate-900"
          }`}
        >
          {/* Subtle Faceted Diamond Sheen (Pure CSS, zero blur) */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rotate-45 opacity-25"
            style={{
              background: pkg.popular
                ? "linear-gradient(135deg, rgba(255,255,255,0.35), transparent 65%)"
                : "linear-gradient(135deg, rgba(139,92,246,0.22), transparent 65%)",
            }}
          />

          <div className="relative z-10">
            {/* Top Row: Rotated Diamond Code Badge + Gem/Offer Badge */}
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-7 h-7 rotate-45 rounded-[6px] flex items-center justify-center shadow-sm ${
                    pkg.popular
                      ? "bg-white/20 border border-white/35 text-amber-200"
                      : "bg-gradient-to-br from-violet-600 to-purple-600 text-white"
                  }`}
                >
                  <span className="-rotate-45 text-[10px] font-mono font-bold">
                    {pkg.code}
                  </span>
                </div>
                <FaGem
                  className={`text-xs ${
                    pkg.popular ? "text-amber-300" : "text-violet-400"
                  }`}
                />
              </div>

              {pkg.badge && (
                <span
                  className={`diamond-cut-sm inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 ${
                    pkg.popular
                      ? "bg-amber-300 text-slate-900"
                      : "bg-purple-100 text-violet-800"
                  }`}
                >
                  <FaStar className="w-2.5 h-2.5" />
                  {pkg.badge}
                </span>
              )}
            </div>

            {/* Title & Price */}
            <h3
              className={`text-base font-bold leading-snug mb-1 ${
                pkg.popular ? "text-white" : "text-slate-900"
              }`}
            >
              {pkg.name}
            </h3>

            <div
              className={`text-xl font-extrabold tracking-tight mb-1.5 ${
                pkg.popular
                  ? "text-white"
                  : "bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent"
              }`}
            >
              {pkg.price}
            </div>

            <p
              className={`text-[11.5px] leading-relaxed line-clamp-2 mb-3.5 ${
                pkg.popular ? "text-purple-100" : "text-slate-500"
              }`}
            >
              {pkg.subtitle}
            </p>

            {/* Diamond Divider */}
            <div className="flex items-center gap-2 mb-3.5">
              <div
                className={`h-px flex-1 ${
                  pkg.popular ? "bg-white/20" : "bg-purple-100"
                }`}
              />
              <div
                className={`w-2 h-2 rotate-45 ${
                  pkg.popular ? "bg-amber-300" : "bg-violet-400"
                }`}
              />
              <div
                className={`h-px flex-1 ${
                  pkg.popular ? "bg-white/20" : "bg-purple-100"
                }`}
              />
            </div>

            {/* Compact Features List */}
            <ul className="space-y-1.5 mb-3">
              {visibleFeatures.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[11.5px] leading-snug"
                >
                  <FaCheckCircle
                    className={`mt-0.5 shrink-0 text-[11px] ${
                      pkg.popular ? "text-amber-300" : "text-violet-600"
                    }`}
                  />
                  <span className={pkg.popular ? "text-purple-50" : "text-slate-600"}>
                    {feat}
                  </span>
                </li>
              ))}
            </ul>

            {hasMore && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-[11px] font-semibold mb-4 cursor-pointer transition-colors ${
                  pkg.popular
                    ? "text-amber-200 hover:text-white"
                    : "text-violet-600 hover:text-violet-800"
                }`}
              >
                {expanded ? (
                  <>
                    <span>Show less</span>
                    <FaChevronUp className="text-[9px]" />
                  </>
                ) : (
                  <>
                    <span>+{pkg.features.length - DEFAULT_VISIBLE_FEATURES} more features</span>
                    <FaChevronDown className="text-[9px]" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* CTA Button */}
          <button
            type="button"
            onClick={() =>
              onSelectPackage?.(
                `${activeTab === "website" ? "Website" : "Software"} - ${pkg.name} (${pkg.price})`
              )
            }
            className={`diamond-cut-sm relative z-10 w-full py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer ${
              pkg.popular
                ? "bg-white text-violet-800 hover:bg-amber-200"
                : "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500"
            }`}
          >
            <span>Get Quote / Book</span>
            <FaArrowRight className="text-[11px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Services({ onSelectPackage }) {
  const [activeTab, setActiveTab] = useState("website");
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const rafRef = useRef(null);

  const packages = activeTab === "website" ? WEBSITE_PACKAGES : SOFTWARE_PACKAGES;
  const addons = activeTab === "website" ? WEBSITE_ADDONS : SOFTWARE_ADDONS;

  // Reset scroll to first card when switching tabs
  useEffect(() => {
    setActiveIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [activeTab]);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = scrollRef.current;
      if (!el) return;
      const cardStep = 325; // 305px card + 20px gap
      const idx = Math.round(el.scrollLeft / cardStep);
      setActiveIndex(Math.max(0, Math.min(packages.length - 1, idx)));
    });
  }, [packages.length]);

  const scrollToCard = useCallback((index) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(packages.length - 1, index));
    el.scrollTo({
      left: clamped * 325,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  }, [packages.length]);

  return (
    <section className="section-padding py-16 sm:py-20 relative overflow-hidden">
      {/* Lightweight Radial Glow (no expensive GPU blur) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(139,92,246,0.08), transparent 45%), radial-gradient(circle at 85% 80%, rgba(168,85,247,0.08), transparent 45%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-violet-700 text-xs font-semibold tracking-wider uppercase mb-3 shadow-sm">
            <HiSparkles />
            <span>Freelance Services &amp; Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Transparent{" "}
            <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
              Development Packages
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-2.5">
            Available for freelance client projects alongside full-time engineering — from responsive business websites to custom SaaS, ERPs, and web applications.
          </p>
        </motion.div>

        {/* Interactive Category Switcher */}
        <div className="flex justify-center mb-7">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-purple-200/80 shadow-[0_10px_24px_-10px_rgba(124,58,237,0.16)]">
            <button
              onClick={() => setActiveTab("website")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                activeTab === "website"
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-purple-500/20"
                  : "text-slate-600 hover:text-violet-700"
              }`}
            >
              <FaGlobe className="text-sm" />
              <span>Website Development</span>
            </button>
            <button
              onClick={() => setActiveTab("software")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                activeTab === "software"
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-purple-500/20"
                  : "text-slate-600 hover:text-violet-700"
              }`}
            >
              <FaLaptopCode className="text-sm" />
              <span>Custom Software &amp; Web Apps</span>
            </button>
          </div>
        </div>

        {/* Scroll Controls & Hint */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <FaGem className="text-violet-500 text-[11px]" />
            <span>Scroll or swipe to explore packages</span>
          </span>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous package"
              className="w-8 h-8 rounded-xl bg-white border border-purple-200 text-violet-700 flex items-center justify-center hover:bg-purple-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= packages.length - 1}
              aria-label="Next package"
              className="w-8 h-8 rounded-xl bg-white border border-purple-200 text-violet-700 flex items-center justify-center hover:bg-purple-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>

        {/* Smooth Horizontal Snap-Scroll Diamond Cards Track */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar py-2 px-1"
            >
              {packages.map((pkg) => (
                <PackageDiamondCard
                  key={pkg.name}
                  pkg={pkg}
                  activeTab={activeTab}
                  onSelectPackage={onSelectPackage}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Diamond Dot Indicators */}
        <div className="flex items-center justify-center gap-2.5 mt-4 mb-10">
          {packages.map((pkg, idx) => (
            <button
              key={pkg.name}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${pkg.name}`}
              className={`transition-all duration-200 cursor-pointer rotate-45 ${
                activeIndex === idx
                  ? "w-3 h-3 bg-violet-600 rounded-[3px]"
                  : "w-2.5 h-2.5 bg-purple-200 hover:bg-purple-300 rounded-[2px]"
              }`}
            />
          ))}
        </div>

        {/* Solutions We Offer (shown on Software tab) */}
        {activeTab === "software" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-8 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white sm:bg-white/85 border border-purple-100 shadow-[0_14px_35px_-12px_rgba(124,58,237,0.12)] sm:backdrop-blur-xl"
          >
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Custom Solutions We Build
            </h3>
            <div className="flex flex-wrap gap-2">
              {SOFTWARE_SOLUTIONS.map((sol) => (
                <span
                  key={sol}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-100 text-violet-800 text-xs font-medium"
                >
                  {sol}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Additional / Optional Services & Payment Terms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Add-ons */}
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white sm:bg-white/85 border border-purple-100 shadow-[0_16px_40px_-14px_rgba(124,58,237,0.12)] sm:backdrop-blur-xl">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-violet-700">
                <FaPlusCircle />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {activeTab === "website" ? "Additional Services" : "Optional Services"}
              </h3>
            </div>
            <div className="divide-y divide-purple-100/80">
              {addons.map((item) => (
                <div
                  key={item.service}
                  className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <span className="text-slate-600">{item.service}</span>
                  <span className="font-semibold text-violet-700 font-mono shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Terms */}
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white sm:bg-white/85 border border-purple-100 shadow-[0_16px_40px_-14px_rgba(124,58,237,0.12)] sm:backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-violet-700">
                  <FaShieldAlt />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Payment Terms &amp; Project Process
                </h3>
              </div>

              {activeTab === "website" ? (
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-1.5 shrink-0" />
                    <span><strong>50% Advance</strong> payment to start the project.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-1.5 shrink-0" />
                    <span><strong>50% Remaining</strong> payable after completion &amp; before final handover.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-1.5 shrink-0" />
                    <span>Domain, hosting, renewal &amp; third-party service charges are separate.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-1.5 shrink-0" />
                    <span>Free maintenance begins from handover (bug fixes &amp; minor content updates).</span>
                  </li>
                </ul>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100">
                      <div className="text-lg font-extrabold text-violet-700">40%</div>
                      <div className="text-[11px] text-slate-600">Advance to start</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100">
                      <div className="text-lg font-extrabold text-violet-700">30%</div>
                      <div className="text-[11px] text-slate-600">Milestone review</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100">
                      <div className="text-lg font-extrabold text-violet-700">30%</div>
                      <div className="text-[11px] text-slate-600">Final handover</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Final quotation is shared after understanding required features, user roles, integrations, and timeline. Third-party APIs, SMS/email gateways &amp; hosting billed separately.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
              <span>Need a custom quote?</span>
              <button
                onClick={() => onSelectPackage?.("Custom Freelance Project Inquiry")}
                className="font-semibold text-violet-700 hover:text-violet-900 flex items-center gap-1 cursor-pointer"
              >
                <span>Discuss Requirements</span>
                <FaArrowRight className="text-[10px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
