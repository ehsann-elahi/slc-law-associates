import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { firmInfo } from '../data/lawFirmData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Legacy', href: '#legacy' },
    { label: 'Practice Areas', href: '#practice' },
    { label: 'Process', href: '#process' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Standing', href: '#standing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? 'bg-[#0A0A0C] border-b border-[#C8A253]/30 py-4'
          : isScrolled
          ? 'bg-[#0A0A0C]/85 backdrop-blur-xl border-b border-[#C8A253]/20 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8A253]/20 to-[#8E6D2F]/10 border border-[#C8A253]/40 flex items-center justify-center group-hover:border-[#E2C47A] transition-colors">
            <svg className="w-6 h-6 text-[#C8A253]" viewBox="0 0 64 64" fill="none">
              <path
                d="M14 16H50M18 20H46M22 20V44M32 20V44M42 20V44M16 44H48M12 49H52"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-white text-2xl font-bold tracking-wide">
              SLC<span className="text-[#C8A253]">.</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-[#C8A253]/80 font-semibold mt-0.5">
              Shafiq Law Chamber
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-[#E2C47A] text-sm font-medium relative group transition-colors duration-300"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#C8A253] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${firmInfo.phones.officeRaw}`}
            className="text-xs font-semibold text-white/80 hover:text-[#E2C47A] flex items-center gap-1.5 transition-colors px-3 py-2"
          >
            <Phone className="w-3.5 h-3.5 text-[#C8A253]" />
            {firmInfo.phones.officeDisplay}
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C8A253] to-[#A67F35] text-[#0A0A0C] text-xs font-extrabold uppercase tracking-wider hover:from-[#E2C47A] hover:to-[#C8A253] hover:shadow-[0_0_25px_rgba(200,162,83,0.45)] transition-all duration-300"
          >
            Book Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2 rounded-lg border border-white/10 hover:border-[#C8A253]/50"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6 text-[#C8A253]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden ${
          isOpen
            ? 'max-h-[520px] py-6 opacity-100 bg-[#0D0D10] border-b border-[#C8A253]/30 shadow-2xl'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white/90 hover:text-[#E2C47A] font-semibold text-base border-b border-white/10 pb-2.5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 rounded-full bg-gradient-to-r from-[#C8A253] to-[#A67F35] text-[#0A0A0C] font-extrabold text-sm uppercase tracking-wider shadow-lg"
            >
              Book Consultation
            </a>
            <a
              href={`tel:${firmInfo.phones.officeRaw}`}
              className="w-full text-center py-2.5 rounded-full border border-[#C8A253]/40 text-[#E2C47A] font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call {firmInfo.phones.officeDisplay}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
