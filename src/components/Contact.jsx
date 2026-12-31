import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Clock } from 'lucide-react';
import { emailjsConfig, firmInfo, practiceAreas } from '../data/lawFirmData';

const Contact = ({ selectedCaseType }) => {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle, sending, success, mailto, error
  const [caseType, setCaseType] = useState(selectedCaseType || 'Criminal Litigation');

  useEffect(() => {
    if (selectedCaseType) {
      setCaseType(selectedCaseType);
    }
  }, [selectedCaseType]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Signature Parallax Monumental Background Text (from Reference Portfolio)
  const y = useTransform(scrollYProgress, [0, 1], ['-18%', '24%']);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');

    const form = formRef.current;
    const fullName = form.querySelector('#fullName')?.value || '';
    const phone = form.querySelector('#phone')?.value || '';
    const email = form.querySelector('#email')?.value || '';
    const message = form.querySelector('#message')?.value || '';

    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    const isConfigured =
      emailjsConfig.serviceId &&
      emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      emailjsConfig.templateId &&
      emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      emailjsConfig.publicKey &&
      emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    if (!isConfigured) {
      const whatsappMsg = encodeURIComponent(
        `Assalam-o-Alaikum SLC & Law Associates,\n\nName: ${fullName}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nCase Type: ${caseType}\n\nCase Details:\n${message}`
      );
      window.open(`https://wa.me/${firmInfo.phones.whatsappNumber}?text=${whatsappMsg}`, '_blank');
      setStatus('mailto');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      );
      setStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0A0A0C] w-full relative overflow-hidden flex items-end pt-20 md:pt-32 pb-0 border-t border-white/10"
    >
      {/* Huge Parallax Background Text */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-10 md:pt-8"
      >
        <h2
          className="text-[22vw] leading-[0.8] font-black text-[#C8A253]/12 uppercase tracking-tighter select-none scale-y-[1.45] origin-top font-display"
        >
          Justice
        </h2>
      </motion.div>

      {/* Overlapping Royal Consultation Card */}
      <div className="relative z-10 w-full flex justify-end items-end mt-12">
        <div
          data-aos="fade-up"
          className="bg-gradient-to-br from-[#C8A253] via-[#B48C3E] to-[#8C6A28] w-full lg:w-[86%] xl:w-[80%] p-6 sm:p-10 md:p-14 text-[#0A0A0C] rounded-tl-none lg:rounded-tl-[2.5rem] shadow-[0_-20px_80px_rgba(0,0,0,0.6)]"
        >
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-[#0A0A0C]/20">
            <div>
              <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-[#0A0A0C]/75">
                Confidential Case Evaluation
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A0A0C] mt-1">
                Speak With Shafiq Law Chamber
              </h3>
            </div>

            <a
              href={firmInfo.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-wider bg-[#0A0A0C] text-[#E2C47A] hover:bg-[#1B1B22] px-5 py-3 rounded-full shadow-lg transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Instant WhatsApp Consultation
            </a>
          </div>

          {/* Direct Chamber Contact Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <a
              href={`tel:${firmInfo.phones.officeRaw}`}
              className="bg-[#0A0A0C]/12 hover:bg-[#0A0A0C]/20 border border-[#0A0A0C]/20 rounded-2xl p-4 transition-colors"
            >
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#0A0A0C]/70 mb-1">
                <Phone className="w-3.5 h-3.5" /> SLC Chamber / WhatsApp
              </div>
              <div className="font-bold text-base text-[#0A0A0C]">{firmInfo.phones.officeDisplay}</div>
            </a>

            <a
              href={`tel:${firmInfo.phones.seniorRaw}`}
              className="bg-[#0A0A0C]/12 hover:bg-[#0A0A0C]/20 border border-[#0A0A0C]/20 rounded-2xl p-4 transition-colors"
            >
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#0A0A0C]/70 mb-1">
                <Phone className="w-3.5 h-3.5" /> Senior Advocate Direct
              </div>
              <div className="font-bold text-base text-[#0A0A0C]">{firmInfo.phones.seniorDisplay}</div>
            </a>

            <a
              href={`mailto:${firmInfo.email}`}
              className="bg-[#0A0A0C]/12 hover:bg-[#0A0A0C]/20 border border-[#0A0A0C]/20 rounded-2xl p-4 transition-colors"
            >
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#0A0A0C]/70 mb-1">
                <Mail className="w-3.5 h-3.5" /> Official Email
              </div>
              <div className="font-bold text-sm text-[#0A0A0C] truncate">{firmInfo.email}</div>
            </a>

            <div className="bg-[#0A0A0C]/12 border border-[#0A0A0C]/20 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#0A0A0C]/70 mb-1">
                <MapPin className="w-3.5 h-3.5" /> Chamber Location
              </div>
              <div className="font-bold text-xs text-[#0A0A0C] leading-snug">
                District Courts, Gojra, Punjab
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-10 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
              {/* Left Inputs */}
              <div className="flex flex-col gap-8">
                <input
                  type="text"
                  id="fullName"
                  name="full_name"
                  placeholder="Your Full Name *"
                  required
                  className="w-full bg-transparent border-b-2 border-[#0A0A0C]/35 pb-3 text-base sm:text-lg focus:outline-none focus:border-[#0A0A0C] transition-colors placeholder-[#0A0A0C]/70 font-semibold rounded-none"
                />

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone / WhatsApp Number *"
                  required
                  className="w-full bg-transparent border-b-2 border-[#0A0A0C]/35 pb-3 text-base sm:text-lg focus:outline-none focus:border-[#0A0A0C] transition-colors placeholder-[#0A0A0C]/70 font-semibold rounded-none"
                />

                <input
                  type="email"
                  id="email"
                  name="user_email"
                  placeholder="Email Address (Optional)"
                  className="w-full bg-transparent border-b-2 border-[#0A0A0C]/35 pb-3 text-base sm:text-lg focus:outline-none focus:border-[#0A0A0C] transition-colors placeholder-[#0A0A0C]/70 font-semibold rounded-none"
                />
              </div>

              {/* Right Inputs */}
              <div className="flex flex-col gap-8">
                <div>
                  <label
                    htmlFor="caseType"
                    className="block text-[11px] font-extrabold uppercase tracking-widest text-[#0A0A0C]/70 mb-2"
                  >
                    Legal Matter / Practice Area
                  </label>
                  <select
                    id="caseType"
                    name="case_type"
                    value={caseType}
                    onChange={(e) => setCaseType(e.target.value)}
                    className="w-full bg-[#0A0A0C]/10 border-b-2 border-[#0A0A0C]/40 py-2.5 px-3 text-base font-bold text-[#0A0A0C] focus:outline-none focus:border-[#0A0A0C] rounded-t-lg cursor-pointer"
                  >
                    {practiceAreas.map((area) => (
                      <option key={area.id} value={area.title} className="bg-[#0A0A0C] text-white">
                        {area.title}
                      </option>
                    ))}
                    <option value="General Legal Consultancy" className="bg-[#0A0A0C] text-white">
                      General Legal Consultancy
                    </option>
                  </select>
                </div>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Briefly describe your legal matter (kept 100% confidential) *"
                  required
                  className="w-full flex-1 min-h-[125px] bg-transparent border-b-2 border-[#0A0A0C]/35 pb-3 text-base sm:text-lg focus:outline-none focus:border-[#0A0A0C] transition-colors placeholder-[#0A0A0C]/70 font-semibold resize-none rounded-none"
                />
              </div>
            </div>

            {/* Bottom Submit Row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-4 border-t border-[#0A0A0C]/20">
              <div className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-[#0A0A0C]/85 max-w-md">
                <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{firmInfo.officeHours}</span>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`px-8 py-4 rounded-full font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-3 transition-all duration-300 shadow-xl cursor-pointer ${
                  status === 'sending'
                    ? 'bg-[#0A0A0C]/60 text-white cursor-not-allowed'
                    : status === 'success'
                    ? 'bg-emerald-700 text-white'
                    : status === 'mailto'
                    ? 'bg-emerald-800 text-white'
                    : status === 'error'
                    ? 'bg-red-800 text-white'
                    : 'bg-[#0A0A0C] text-[#E2C47A] hover:bg-[#1B1B22] hover:scale-[1.02]'
                }`}
              >
                {status === 'sending'
                  ? 'Sending Inquiry...'
                  : status === 'success'
                  ? 'Consultation Requested ✓'
                  : status === 'mailto'
                  ? 'Opening WhatsApp Consultation...'
                  : status === 'error'
                  ? 'Please Fill Required Fields'
                  : 'Request Confidential Consultation'}
                {status === 'idle' && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
