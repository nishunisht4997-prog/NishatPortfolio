import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaPaperPlane,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaCheckCircle,
  FaTimes,
  FaSpinner,
  FaCopy,
  FaWhatsapp,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import emailjs from "@emailjs/browser";
import SEOHead from "../SEO/SEOHead";
import { SEO_CONFIGS } from "../SEO/seoConfigs";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const PACKAGE_OPTIONS = [
  "Website - Basic Landing Page (₹5,000 – ₹7,000)",
  "Website - Standard Business Website (₹8,000 – ₹10,000)",
  "Website - Advanced Business Website (₹13,000 – ₹18,000)",
  "Website - Premium Custom Website (₹20,000 – ₹25,000)",
  "Software - Basic Web App (₹15,000 onwards)",
  "Software - Standard Web App (₹35,000 onwards)",
  "Software - Professional Software (₹75,000 onwards)",
  "Software - Enterprise Platform (₹1,50,000 onwards)",
  "Custom Freelance Project Inquiry",
  "Full-Time / Job Opportunity",
];

function Contact({ selectedPackage = "" }) {
  const [inquiryType, setInquiryType] = useState("freelance");
  const [servicePackage, setServicePackage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setInquiryType("freelance");
      setServicePackage(selectedPackage);
    }
  }, [selectedPackage]);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText("nnishat0079@gmail.com");
    setCopied(true);
    showToast("success", "Email address copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  }, [showToast]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
        showToast("error", "Please fill in all fields");
        return;
      }

      setIsSubmitting(true);

      const enrichedMessage = `[Inquiry Type: ${
        inquiryType === "freelance" ? "Freelance Project" : "Full-Time / Job Role"
      }]${servicePackage ? `\n[Package: ${servicePackage}]` : ""}\n\n${formData.message}`;

      try {
        if (!EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY) {
          window.location.href = `mailto:nnishat0079@gmail.com?subject=${encodeURIComponent(
            `${inquiryType === "freelance" ? "Freelance Project" : "Job"} Inquiry from ${formData.name}`
          )}&body=${encodeURIComponent(enrichedMessage)}%0A%0AFrom: ${encodeURIComponent(formData.email)}`;
          showToast("success", "Opening your default email client...");
          setFormData({ name: "", email: "", message: "" });
          return;
        }

        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: enrichedMessage,
          },
          EMAILJS_PUBLIC_KEY
        );

        showToast("success", "Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } catch (error) {
        console.error("EmailJS error:", error);
        window.location.href = `mailto:nnishat0079@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(enrichedMessage)}`;
        showToast("success", "Redirecting to your mail client...");
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, inquiryType, servicePackage, showToast]
  );

  const contactMethods = [
    {
      icon: FaEnvelope,
      label: "Direct Email",
      value: "nnishat0079@gmail.com",
      href: "mailto:nnishat0079@gmail.com",
      action: "Send Email",
    },
    {
      icon: FaPhone,
      label: "Phone / Call",
      value: "+91 7205997890",
      href: "tel:+917205997890",
      action: "Call Now",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "Odisha, India",
      href: "https://maps.google.com/?q=Odisha+India",
      action: "View Map",
    },
  ];

  return (
    <>
      <SEOHead {...SEO_CONFIGS.contact} />

      <section className="section-padding py-14 sm:py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-violet-700 text-xs font-semibold tracking-wider uppercase mb-3 shadow-sm">
              <HiSparkles />
              <span>Let's Build Together</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Get In{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>

            <p className="text-slate-600 text-base md:text-lg max-w-xl mx-auto mt-3">
              Connect for freelance website &amp; custom software projects, or full-stack development opportunities.
            </p>
          </motion.div>

          {/* Grid Layout */}
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left: 3D Contact & Freelance Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="glass-3d-card rounded-3xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Send a Message</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fill in your details below and I'll respond within 24 hours.
                    </p>
                  </div>

                  {/* Inquiry Type Switch */}
                  <div className="inline-flex p-1 rounded-xl bg-purple-50 border border-purple-100">
                    <button
                      type="button"
                      onClick={() => setInquiryType("freelance")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        inquiryType === "freelance"
                          ? "bg-violet-600 text-white shadow-sm"
                          : "text-slate-600 hover:text-violet-700"
                      }`}
                    >
                      Freelance Project
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType("job")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        inquiryType === "job"
                          ? "bg-violet-600 text-white shadow-sm"
                          : "text-slate-600 hover:text-violet-700"
                      }`}
                    >
                      Job / Hiring
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-purple-50/40 border border-purple-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm transition-all"
                        placeholder="e.g. Rahul Sharma"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-purple-50/40 border border-purple-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm transition-all"
                        placeholder="e.g. rahul@company.com"
                        required
                      />
                    </div>
                  </div>

                  {inquiryType === "freelance" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Select Package / Service (Optional)
                      </label>
                      <select
                        value={servicePackage}
                        onChange={(e) => setServicePackage(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-purple-50/40 border border-purple-200 text-slate-800 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm transition-all"
                      >
                        <option value="">-- Choose a Package or Custom Scope --</option>
                        {PACKAGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Project Details / Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-purple-50/40 border border-purple-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm transition-all resize-none"
                      placeholder={
                        inquiryType === "freelance"
                          ? "Tell me about your website, web app, or custom software requirements..."
                          : "Tell me about the role, team, or opportunity..."
                      }
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white font-bold hover:scale-[1.01] shadow-lg shadow-purple-500/25 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="text-sm animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {inquiryType === "freelance" ? "Request Freelance Quote" : "Send Message"}
                        </span>
                        <FaPaperPlane className="text-xs" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Right: Direct Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-4"
            >
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl glass-3d-card flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-violet-700 text-base group-hover:scale-110 transition-transform">
                      <method.icon />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{method.label}</p>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">
                        {method.value}
                      </p>
                    </div>
                  </div>

                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline flex-shrink-0"
                  >
                    {method.action}
                  </a>
                </div>
              ))}

              {/* WhatsApp Direct Freelance Connect */}
              <a
                href={`https://wa.me/917205997890?text=${encodeURIComponent(
                  servicePackage
                    ? `Hi Nishat, I'm interested in your ${servicePackage} package.`
                    : "Hi Nishat, I would like to discuss a freelance project."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-white border border-emerald-200 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between group block"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-700 font-semibold">Instant Freelance Chat</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-700 group-hover:translate-x-1 transition-transform">
                  Message ↗
                </span>
              </a>

              {/* Quick Copy Email Card */}
              <div className="p-5 rounded-2xl glass-3d-card flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Quick Copy</p>
                  <p className="text-xs font-mono text-slate-800 mt-0.5">
                    nnishat0079@gmail.com
                  </p>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 text-violet-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <FaCopy className="text-[11px]" />
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              </div>

              {/* LinkedIn Link Card */}
              <a
                href="https://www.linkedin.com/in/nishat-a-a10668206?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-gradient-to-r from-violet-50 via-purple-50 to-white border border-purple-200 hover:border-violet-400 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between group block"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-violet-600 text-white flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm">
                    <FaLinkedin />
                  </div>
                  <div>
                    <p className="text-xs text-violet-700 font-semibold">LinkedIn Network</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">
                      Connect with Nishat Anjum
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-violet-700 group-hover:translate-x-1 transition-transform">
                  Connect ↗
                </span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl backdrop-blur-md text-sm font-medium ${
                toast.type === "success"
                  ? "bg-white text-violet-900 border border-purple-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {toast.type === "success" ? (
                <FaCheckCircle className="text-violet-600" />
              ) : (
                <FaTimes className="text-red-500" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}

export default Contact;
