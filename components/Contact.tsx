import React, { useState, useRef } from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Copy, Check, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const requestCvMailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    'CV Request — Mobile (Flutter/Kotlin) & Go Backend Role'
  )}&body=${encodeURIComponent(
    "Hi Harrison,\n\nI would like to request a copy of your latest CV for an engineering role we're hiring for.\n\nRole / Company:\n"
  )}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const subject = encodeURIComponent(`Inquiry from ${formData.name} via Portfolio`);
      const body = encodeURIComponent(
        `Hi Harrison,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent via portfolio`
      );
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const phoneNumber = PERSONAL_INFO.phone.replace(/\s/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  const callUrl = `tel:${phoneNumber}`;

  return (
    <section id="contact" className="py-24 lg:py-28 bg-[#FAF9FF] relative overflow-hidden border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN - DIRECT CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: FLUID_EASE }}
            className="lg:col-span-5"
          >
            <p className="text-purple-700 font-bold text-sm tracking-wide mb-3">
              Open for Full-Time &amp; Engineering Consultancy
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-5 tracking-tight leading-[1.1] text-balance">
              Let's build your next mobile &amp; Go platform.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-9">
              Hiring for a Flutter (Android &amp; iOS), native Kotlin, or Go backend role? Reach out directly or request my latest CV via email—I typically respond within 24 hours.
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-purple-300/80 transition-colors duration-200">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 bg-purple-50 border border-purple-100 text-purple-700 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 font-medium">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-base text-slate-950 font-bold hover:text-purple-700 transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-purple-50 text-slate-700 hover:text-purple-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-purple-300/80 transition-colors duration-200">
                <div className="w-11 h-11 bg-purple-50 border border-purple-100 text-purple-700 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Direct Line</p>
                  <a
                    href={callUrl}
                    className="text-sm sm:text-base text-slate-950 font-bold hover:text-purple-700 transition-colors tabular-nums"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-purple-300/80 transition-colors duration-200">
                <div className="w-11 h-11 bg-purple-50 border border-purple-100 text-purple-700 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Location</p>
                  <p className="text-sm sm:text-base text-slate-950 font-bold">
                    {PERSONAL_INFO.location} · Remote-Ready (EAT / UTC+3)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={requestCvMailto}
                className="px-4 py-3 bg-purple-600 hover:bg-purple-700 hover:-translate-y-0.5 active:scale-[0.98] text-white rounded-xl transition-all duration-200 inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Request CV</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5 active:scale-[0.98] text-white rounded-xl transition-all duration-200 inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-[#0077B5] hover:bg-[#005E93] hover:-translate-y-0.5 active:scale-[0.98] text-white rounded-xl transition-all duration-200 inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-white border border-slate-200 hover:border-emerald-400 hover:-translate-y-0.5 active:scale-[0.98] text-slate-800 hover:text-emerald-700 rounded-xl transition-all duration-200 inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - DIRECT MESSAGE FORM */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06, ease: FLUID_EASE }}
            className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xs"
          >
            <h3 className="text-xl font-bold text-slate-950 mb-1">
              Send a Direct Note
            </h3>
            <p className="text-sm text-slate-500 mb-7">
              Opens your mail client pre-filled, or use the one-click Copy Email button on the left for webmail.
            </p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Alex Rivera"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-purple-500/25 focus:border-purple-500 focus:bg-white transition-all duration-200 outline-none text-slate-900 font-medium placeholder:text-slate-400 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-2">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="alex@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-purple-500/25 focus:border-purple-500 focus:bg-white transition-all duration-200 outline-none text-slate-900 font-medium placeholder:text-slate-400 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-2">
                  Role or Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Share details about the role, mobile/Go stack, or timeline..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-purple-500/25 focus:border-purple-500 focus:bg-white transition-all duration-200 outline-none resize-none text-slate-900 font-medium placeholder:text-slate-400 text-sm"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-center font-semibold text-sm">
                  Email draft opened. If your browser didn't launch a mail app, copy {PERSONAL_INFO.email} directly.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center font-semibold text-sm">
                  Could not open mail client. Please copy {PERSONAL_INFO.email} directly.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 hover:-translate-y-0.5 active:scale-[0.99] text-white rounded-xl font-semibold shadow-sm hover:shadow-md hover:shadow-purple-600/20 transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{isSubmitting ? 'Opening draft...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
