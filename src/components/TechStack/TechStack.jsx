import { motion } from 'framer-motion';
import SEOHead from '../SEO/SEOHead';
import { SEO_CONFIGS } from '../SEO/seoConfigs';
import {
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiPhp,
  SiGit,
  SiNextdotjs,
  SiPostman,
  SiNetlify,
  SiRender,
  SiHostinger,
  SiGithub,
  SiExpress,
  SiJavascript,
  SiHtml5,
} from 'react-icons/si';
import { FaCode, FaNode, FaCss3Alt, FaDatabase, FaServer, FaTools } from 'react-icons/fa';
import { VscVscode } from "react-icons/vsc";
import { HiSparkles } from "react-icons/hi2";

function TechStack() {
  const skillCategories = [
    {
      title: "Frontend Engineering",
      icon: FaCode,
      color: "from-violet-500/15 to-purple-500/15",
      accent: "text-violet-700",
      borderColor: "hover:border-violet-300",
      description: "Building responsive, accessible, high-performance user interfaces.",
      skills: [
        { name: "React.js", icon: SiReact, color: "#0284C7", level: "Advanced" },
        { name: "Next.js", icon: SiNextdotjs, color: "#0F172A", level: "Proficient" },
        { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#CA8A04", level: "Advanced" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#0891B2", level: "Expert" },
        { name: "HTML5", icon: SiHtml5, color: "#EA580C", level: "Expert" },
        { name: "CSS3", icon: FaCss3Alt, color: "#2563EB", level: "Advanced" },
      ],
    },
    {
      title: "Backend & RESTful APIs",
      icon: FaServer,
      color: "from-purple-500/15 to-fuchsia-500/15",
      accent: "text-purple-700",
      borderColor: "hover:border-purple-300",
      description: "Designing secure server logic, auth workflows, and REST services.",
      skills: [
        { name: "Node.js", icon: FaNode, color: "#16A34A", level: "Proficient" },
        { name: "Express.js", icon: SiExpress, color: "#0F172A", level: "Proficient" },
        { name: "PHP", icon: SiPhp, color: "#6D28D9", level: "Proficient" },
        { name: "RESTful APIs", icon: FaCode, color: "#E11D48", level: "Advanced" },
        { name: "Auth & Sessions", icon: FaTools, color: "#059669", level: "Proficient" },
      ],
    },
    {
      title: "Databases & Architecture",
      icon: FaDatabase,
      color: "from-indigo-500/15 to-violet-500/15",
      accent: "text-indigo-700",
      borderColor: "hover:border-indigo-300",
      description: "Relational schema design, query optimization, and NoSQL stores.",
      skills: [
        { name: "PostgreSQL", icon: SiPostgresql, color: "#2563EB", level: "Proficient" },
        { name: "MySQL", icon: SiMysql, color: "#0284C7", level: "Advanced" },
        { name: "MongoDB", icon: SiMongodb, color: "#16A34A", level: "Proficient" },
        { name: "Schema Design", icon: FaDatabase, color: "#D97706", level: "Advanced" },
      ],
    },
    {
      title: "Cloud, Hosting & Tools",
      icon: FaTools,
      color: "from-fuchsia-500/15 to-purple-500/15",
      accent: "text-fuchsia-700",
      borderColor: "hover:border-fuchsia-300",
      description: "Continuous deployments, server administration, and version control.",
      skills: [
        { name: "Hostinger cPanel", icon: SiHostinger, color: "#673DE6", level: "Production" },
        { name: "Render", icon: SiRender, color: "#0D9488", level: "Production" },
        { name: "Netlify", icon: SiNetlify, color: "#0891B2", level: "Production" },
        { name: "Git", icon: SiGit, color: "#EA580C", level: "Advanced" },
        { name: "GitHub", icon: SiGithub, color: "#0F172A", level: "Advanced" },
        { name: "Postman", icon: SiPostman, color: "#EA580C", level: "Proficient" },
        { name: "VS Code", icon: VscVscode, color: "#0284C7", level: "Expert" },
      ],
    },
  ];

  return (
    <>
      <SEOHead {...SEO_CONFIGS.techStack} />

      <section className="section-padding py-14 sm:py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 relative z-10">
          {/* Section Header */}
          <motion.div
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-violet-700 text-xs font-semibold tracking-wider uppercase mb-3 shadow-sm">
              <HiSparkles />
              <span>Skills &amp; Technologies</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Technical{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                Expertise
              </span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mt-3">
              Production-tested tech stack powering scalable healthcare portals, SaaS ERPs, and cloud applications.
            </p>
          </motion.div>

          {/* 3D Skill Bento Grid (4 Categories) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.title}
                className={`p-6 md:p-8 rounded-3xl glass-3d-card ${cat.borderColor} hover:-translate-y-1 flex flex-col justify-between group`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} border border-purple-100 flex items-center justify-center ${cat.accent} text-xl group-hover:scale-110 transition-transform`}
                    >
                      <cat.icon />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-500">{cat.description}</p>
                    </div>
                  </div>

                  {/* Skills Pills / Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-6">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-2xl bg-purple-50/50 border border-purple-100 hover:border-violet-300 hover:bg-white hover:shadow-md hover:shadow-purple-500/10 transition-all duration-200 flex flex-col items-center justify-center text-center group/item"
                      >
                        <skill.icon
                          className="text-2xl mb-1.5 transition-transform group-hover/item:scale-110"
                          style={{ color: skill.color }}
                        />
                        <span className="text-xs font-semibold text-slate-800 line-clamp-1">
                          {skill.name}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Stack Coverage</span>
                  <span className={`font-mono font-semibold ${cat.accent}`}>
                    {cat.skills.length} Core Technologies
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default TechStack;
