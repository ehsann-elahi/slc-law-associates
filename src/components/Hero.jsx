import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Phone, MessageCircle, Award, ArrowRight } from 'lucide-react';
import heroFatherSon from '../assets/hero/hero-father-son.jpg';
import heroShafiq from '../assets/hero/hero-shafiq.jpg';
import heroJunaid from '../assets/hero/hero-junaid.jpg';
import { firmInfo, heroContent } from '../data/lawFirmData';

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 'father-son',
      label: 'Father & Son',
      caption: 'Adv. Ch. Shafiq Akram Gujjar & Adv. Ch. M. Junaid Shafiq Gujjar',
      image: heroFatherSon,
      mobilePos: 'object-[68%_15%]',
      desktopPos: 'object-[76%_16%]',
    },
    {
      id: 'shafiq',
      label: 'Senior Advocate',
      caption: 'Adv. Ch. Muhammad Shafiq Akram Gujjar — 5× Ex-President Bar Gojra',
      image: heroShafiq,
      mobilePos: 'object-[76%_16%]',
      desktopPos: 'object-[78%_16%]',
    },
    {
      id: 'junaid',
      label: 'Managing Advocate',
      caption: 'Adv. Ch. Muhammad Junaid Shafiq Gujjar — General Secretary Bar Gojra 2026–27',
      image: heroJunaid,
      mobilePos: 'object-[76%_15%]',
      desktopPos: 'object-[78%_15%]',
    },
  ];

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: 'ease-out',
    });

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const current = slides[activeSlide];

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#0A0A0C] pt-[76px] pb-12 lg:pt-28 lg:pb-12 lg:min-h-[660px] lg:h-[100svh] lg:max-h-[840px] flex flex-col lg:flex-row lg:items-center"
    >
      {/* DESKTOP ONLY (lg+): Full-Bleed Cinematic Crossfading Background */}
      <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden bg-[#0A0A0C]">
        <AnimatePresence mode="sync">
          <motion.img
            key={`desktop-${current.id}`}
            src={current.image}
            alt={current.caption}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className={`absolute inset-0 w-full h-full object-cover ${current.desktopPos} select-none`}
          />
        </AnimatePresence>

        {/* Left-to-right gradient keeps text crisp while portraits on the right stay 100% clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/95 via-[#0A0A0C]/65 via-45% to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/55 pointer-events-none" />
      </div>

      {/* Left Floating Social / Quick Contact Bar (Desktop xl+) */}
      <div className="hidden xl:flex flex-col items-center gap-4 fixed left-5 top-1/2 -translate-y-1/2 z-40">
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-[#C8A253]/60" />
        <a
          href={firmInfo.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full border border-white/15 bg-black/60 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-[#E2C47A] hover:border-[#C8A253] transition-all duration-300 hover:scale-110"
          aria-label="Facebook"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
          </svg>
        </a>
        <a
          href={firmInfo.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full border border-white/15 bg-black/60 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-emerald-400 hover:border-emerald-400/60 transition-all duration-300 hover:scale-110"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
        <a
          href={`tel:${firmInfo.phones.officeRaw}`}
          className="w-9 h-9 rounded-full border border-white/15 bg-black/60 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-[#E2C47A] hover:border-[#C8A253] transition-all duration-300 hover:scale-110"
          aria-label="Call SLC"
        >
          <Phone className="w-4 h-4" />
        </a>
        <div className="w-[1px] h-10 bg-gradient-to-t from-transparent to-[#C8A253]/60" />
      </div>

      {/* Main Hero Text & Conversion Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 w-full pt-4 lg:pt-0">
        <div className="max-w-xl lg:max-w-[540px] xl:max-w-[600px] mx-auto lg:mx-0 flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C8A253]/40 bg-black/50 backdrop-blur-md mb-2.5">
            <Award className="w-3 h-3 text-[#E2C47A] shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#E2C47A]">
              5× Ex-President Bar Gojra Legacy • Est. 1988
            </span>
          </div>

          {/* Compact High-Impact Headline */}
          <h1 className="font-display text-white text-3xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.9rem] font-bold leading-[1.06] tracking-tight mb-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]">
            {heroContent.greeting}
            <span className="block text-gold-gradient italic text-2xl sm:text-4xl lg:text-[2.6rem] xl:text-[3rem] mt-1">
              {heroContent.titleHighlight}
            </span>
            <span className="block font-sans text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-white/80 mt-2.5">
              {heroContent.titleSub}
            </span>
          </h1>

          {/* Concise Subtitle */}
          <p className="text-white/80 text-xs sm:text-sm lg:text-[15px] leading-relaxed mb-5 lg:mb-6 max-w-lg">
            {heroContent.subtitle}
          </p>

          {/* Responsive Conversion CTAs — Sleek Compact Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 w-full mb-5">
            <a
              href="#contact"
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-gradient-to-r from-[#C8A253] to-[#A67F35] text-[#0A0A0C] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider hover:from-[#E2C47A] hover:to-[#C8A253] transition-all duration-300 shadow-[0_6px_20px_rgba(200,162,83,0.3)] flex items-center justify-center gap-1.5"
            >
              Book Case Review
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={firmInfo.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-emerald-600/20 border border-emerald-400/55 text-emerald-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider hover:bg-emerald-600 hover:text-white transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              WhatsApp
            </a>

            <a
              href={`tel:${firmInfo.phones.officeRaw}`}
              className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-black/50 border border-white/20 text-white text-[11px] sm:text-xs font-semibold hover:border-[#C8A253] hover:text-[#E2C47A] transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-[#C8A253] shrink-0" />
              {firmInfo.phones.officeDisplay}
            </a>
          </div>

          {/* MOBILE & TABLET ONLY (< lg): Clean Portrait Showcase Right Below CTA Buttons */}
          <div className="lg:hidden w-full mb-5">
            <div className="relative w-full h-[240px] sm:h-[340px] md:h-[400px] rounded-2xl overflow-hidden border border-[#C8A253]/35 bg-[#111115] shadow-[0_16px_45px_rgba(0,0,0,0.6)]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={`mobile-${current.id}`}
                  src={current.image}
                  alt={current.caption}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  className={`absolute inset-0 w-full h-full object-cover ${current.mobilePos} select-none`}
                />
              </AnimatePresence>

              {/* Subtle bottom fade only for caption legibility — faces stay 100% clear */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/35 to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="text-[10px] sm:text-xs font-bold text-[#E2C47A] tracking-wide truncate">
                  {current.caption}
                </span>
              </div>
            </div>

            {/* Mobile Slide Switcher Pills directly beneath portrait */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5">
              {slides.map((slide, idx) => (
                <button
                  key={`mob-btn-${slide.id}`}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                    activeSlide === idx
                      ? 'bg-[#C8A253] text-[#0A0A0C] border-[#E2C47A] shadow-[0_0_12px_rgba(200,162,83,0.35)]'
                      : 'bg-white/5 text-white/70 border-white/15 hover:border-[#C8A253]/50'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          </div>

          {/* Compact 4-Stat Authority Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full pt-4 border-t border-white/15">
            {heroContent.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-black/50 backdrop-blur-md border border-white/12 rounded-xl p-2.5 text-center lg:text-left hover:border-[#C8A253]/50 transition-colors"
              >
                <div className="font-display text-lg sm:text-2xl font-bold text-[#E2C47A] leading-none">
                  {stat.value}
                </div>
                <div className="text-[10px] text-white/70 font-medium mt-1 leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP Slide Switcher Pills (Compact, sits cleanly above the fold) */}
          <div className="hidden lg:flex items-center gap-2 mt-5">
            {slides.map((slide, idx) => (
              <button
                key={`desk-btn-${slide.id}`}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer backdrop-blur-md border ${
                  activeSlide === idx
                    ? 'bg-[#C8A253] text-[#0A0A0C] border-[#E2C47A] shadow-[0_0_18px_rgba(200,162,83,0.4)]'
                    : 'bg-black/50 text-white/75 border-white/15 hover:border-[#C8A253]/60 hover:text-white'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
