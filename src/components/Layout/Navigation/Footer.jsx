import { useEffect, useState } from 'react';
import { FaLinkedin, FaHeart, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://www.linkedin.com/in/nishat-a-a10668206?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      url: 'mailto:nnishat0079@gmail.com',
    },
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services & Pricing', href: '#services' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-white/60 backdrop-blur-md">
      {/* Subtle top border with purple gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-xl h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent"></div>

      <div className="py-12 px-6">
        <motion.div
          className="flex flex-col items-center gap-7"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Logo & Name */}
          <motion.a
            href="#home"
            className="group flex items-center gap-1.5"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              Nishat Anjum
            </span>
            <span className="text-violet-600 text-2xl">.</span>
          </motion.a>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-violet-700 transition-colors duration-300"
                whileHover={{ y: -1 }}
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target={social.url.startsWith('mailto') ? undefined : '_blank'}
                rel={social.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="w-10 h-10 rounded-full bg-white border border-purple-200 shadow-sm flex items-center justify-center text-slate-600 hover:text-violet-700 hover:border-violet-400 hover:bg-purple-50 transition-all duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
              >
                <social.icon className="text-base" />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-purple-200"></div>

          {/* Copyright & Info */}
          <div className="flex flex-col items-center gap-1.5 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              Made with
              <motion.span
                className="text-violet-600"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                <FaHeart className="text-xs" />
              </motion.span>
              by <span className="text-slate-800 font-semibold">Nishat Anjum</span>
            </span>
            <span className="text-slate-400 text-xs font-mono">
              © {currentYear} • Full-Stack Web Developer &amp; Freelancer
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        className="fixed bottom-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-md border border-purple-200 text-violet-600 rounded-full shadow-lg shadow-purple-500/15 flex items-center justify-center z-50 hover:bg-violet-600 hover:text-white transition-all duration-300 cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
        aria-label="Scroll to top"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </motion.button>
    </footer>
  );
};

export default Footer;
