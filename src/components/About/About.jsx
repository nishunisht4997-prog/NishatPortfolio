import { motion } from "framer-motion";
import {
  FaServer,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaRocket,
  FaCheckCircle,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

function About() {
  return (
    <section className="section-padding py-14 sm:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-violet-700 text-xs font-semibold tracking-wider uppercase mb-3 shadow-sm">
            <HiSparkles />
            <span>Profile &amp; Background</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            About{" "}
            <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mt-3">
            Full-Stack Web Developer &amp; Freelancer passionate about solving real-world challenges through scalable architecture.
          </p>
        </motion.div>

        {/* ================= 3D BENTO GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {/* Bento Card 1: Main Story */}
          <motion.div
            className="md:col-span-2 lg:col-span-2 p-5 sm:p-6 md:p-8 rounded-3xl glass-3d-card hover:-translate-y-1 flex flex-col justify-between group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-purple-200 bg-purple-50 shadow-md shadow-purple-500/15 flex-shrink-0">
                  <img
                    src="/PortfollioAbout.jpeg"
                    alt="Nishat Anjum"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 flex flex-wrap items-center gap-2">
                    Nishat Anjum
                    <span className="text-violet-700 text-xs font-mono px-2.5 py-0.5 rounded-lg bg-purple-50 border border-purple-200">
                      Full-Stack Dev
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Geinca Futuristic Tech • Freelance Developer • MCA Scholar
                  </p>
                </div>
              </div>

              <h4 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                Building reliable healthcare portals, ed-tech systems &amp; commercial business apps.
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Results-driven Full-Stack Web Developer with hands-on expertise building and deploying modern web applications across JavaScript ecosystems (
                <span className="text-violet-700 font-semibold">React.js, Next.js, Node.js</span>) as well as robust{" "}
                <span className="text-purple-700 font-semibold">PHP &amp; MySQL</span> architectures.
              </p>
              <p className="text-slate-500 text-sm leading-relaxed">
                Alongside my full-time engineering role, I partner with startups and businesses as a{" "}
                <span className="text-slate-800 font-semibold">freelance developer</span> to deliver custom websites, web apps, and business automation software hosted on{" "}
                <span className="text-slate-700 font-medium">Hostinger cPanel, Render, and Netlify</span>.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-purple-100 flex flex-wrap gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-violet-700">
                <FaCheckCircle className="text-xs" /> Clean Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 text-purple-700">
                <FaCheckCircle className="text-xs" /> 3D &amp; Responsive UX
              </span>
              <span className="inline-flex items-center gap-1.5 text-indigo-700">
                <FaCheckCircle className="text-xs" /> Live Cloud Deployments
              </span>
            </div>
          </motion.div>

          {/* Bento Card 2: 5 Live Production Platforms */}
          <motion.div
            className="md:col-span-1 lg:col-span-2 p-5 sm:p-6 md:p-8 rounded-3xl glass-3d-card hover:-translate-y-1 flex flex-col justify-between group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 text-white flex items-center justify-center text-xl mb-4 shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform">
                <FaRocket />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                5 Live Production Platforms
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Commercial production websites engineered, customized, and deployed across IT &amp; software, healthcare diagnostics, and e-commerce enterprises.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:border-violet-300 transition-colors">
                  <div className="font-semibold text-violet-700">Geinca Tech</div>
                  <div className="text-slate-500 text-[11px]">geinca.com</div>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:border-violet-300 transition-colors">
                  <div className="font-semibold text-violet-700">DharmaShok</div>
                  <div className="text-slate-500 text-[11px]">dharmashok.in</div>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:border-violet-300 transition-colors">
                  <div className="font-semibold text-violet-700">Delhi Diagno</div>
                  <div className="text-slate-500 text-[11px]">delhidiagno.in</div>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:border-violet-300 transition-colors">
                  <div className="font-semibold text-violet-700">Gems and Vastu</div>
                  <div className="text-slate-500 text-[11px]">gemsandvastuhub.com</div>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100 hover:border-violet-300 transition-colors col-span-2 sm:col-span-1">
                  <div className="font-semibold text-violet-700">Raj Residency</div>
                  <div className="text-slate-500 text-[11px]">rajresidencykoraput.in</div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 text-xs text-slate-500 border-t border-purple-100 flex items-center justify-between">
              <span>5 Commercial Deployments on Live Domains</span>
              <span className="text-violet-700 font-mono font-semibold text-[11px]">
                100% Production
              </span>
            </div>
          </motion.div>

          {/* Bento Card 3: Cloud Hosting & Infrastructure */}
          <motion.div
            className="md:col-span-1 lg:col-span-1 p-5 sm:p-6 rounded-3xl glass-3d-card hover:-translate-y-1 flex flex-col justify-between group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-violet-700 text-lg mb-4 group-hover:scale-110 transition-transform">
                <FaServer />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Cloud &amp; Deployment
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                Hands-on production setups on Hostinger cPanel, Render, Netlify, custom domain mapping, and SSL configurations.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-purple-50 text-violet-800 border border-purple-100">
                Hostinger
              </span>
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-purple-50 text-violet-800 border border-purple-100">
                Render
              </span>
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-purple-50 text-violet-800 border border-purple-100">
                Netlify
              </span>
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-purple-50 text-violet-800 border border-purple-100">
                Git/GitHub
              </span>
            </div>
          </motion.div>

          {/* Bento Card 4: Academic Foundation */}
          <motion.div
            className="md:col-span-1 lg:col-span-2 p-5 sm:p-6 rounded-3xl glass-3d-card hover:-translate-y-1 flex flex-col justify-between group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 text-lg mb-4 group-hover:scale-110 transition-transform">
                <FaGraduationCap />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Education &amp; Academics
              </h3>
              <p className="text-xs text-violet-700 font-semibold mb-3">
                Master of Computer Applications (MCA) — 2nd Year
              </p>
              <p className="text-slate-600 text-xs leading-relaxed">
                Suddhananda School of Mgmt. &amp; CS • Strong foundation in data structures, database optimization, algorithms, and modern distributed web systems.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
              <span className="text-violet-700 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse"></span>
                Pursuing – 2nd Year
              </span>
              <span className="text-slate-700 font-mono">Odisha, India</span>
            </div>
          </motion.div>

          {/* Bento Card 5: Location & Availability */}
          <motion.div
            className="md:col-span-1 lg:col-span-1 p-5 sm:p-6 rounded-3xl glass-3d-card hover:-translate-y-1 flex flex-col justify-between group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-violet-700 text-lg mb-4 group-hover:scale-110 transition-transform">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Location &amp; Status
              </h3>
              <p className="text-slate-800 text-xs font-semibold">Odisha, India</p>
              <p className="text-slate-500 text-xs leading-relaxed mt-1">
                Working full-time &amp; available for freelance web, app, and custom software projects.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse"></span>
              <span className="text-xs font-semibold text-violet-700">
                Open for Freelance
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
