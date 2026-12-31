import { firmInfo } from '../data/lawFirmData';

const Footer = () => {
  return (
    <footer className="bg-[#0E0E11] text-[#D8D3C8] pt-16 pb-24 sm:pb-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[45vh] border-t border-[#C8A253]/20">
      {/* Top Row */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 font-medium">
        <div className="flex flex-col gap-1.5">
          <p className="text-[#E2C47A] font-bold uppercase">{firmInfo.brandName}</p>
          <p>{firmInfo.chamberName}</p>
          <p className="text-white/50">{firmInfo.motto}</p>
        </div>

        <div className="flex flex-col gap-1.5 md:items-center">
          <p className="text-white">5× Ex-President Bar Gojra Legacy</p>
          <p className="text-[#C8A253]">General Secretary Bar Gojra (2026–27)</p>
          <a
            href="#practice"
            className="underline hover:text-[#E2C47A] transition-colors mt-1 underline-offset-4"
          >
            View Practice Areas
          </a>
        </div>

        <div className="flex flex-col gap-1.5 md:items-end">
          <p>{firmInfo.shortLocation}</p>
          <p className="text-[#E2C47A]">Chamber: {firmInfo.phones.officeDisplay}</p>
          <p className="text-white/50">Senior: {firmInfo.phones.seniorDisplay}</p>
        </div>
      </div>

      {/* Middle Monumental Wordmark (Adapting Reference Portfolio Footer.jsx) */}
      <div className="w-full flex justify-center items-center py-16 md:py-20 overflow-hidden">
        <h2 className="font-display text-[12vw] md:text-[10.5vw] leading-none font-bold tracking-tight lowercase select-none text-gold-gradient w-full text-center opacity-90">
          shafiq law chamber
        </h2>
      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-end font-medium border-t border-white/10 pt-8">
        <div className="flex flex-col gap-3">
          <a
            href="#contact"
            className="underline hover:text-[#E2C47A] transition-colors underline-offset-4 font-bold uppercase"
          >
            Book Consultation
          </a>
          <p className="text-white/45 text-[9px] md:text-[10px]">
            © {new Date().getFullYear()} {firmInfo.brandName} ({firmInfo.chamberName}). All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:items-center text-center">
          <a
            href={`mailto:${firmInfo.email}`}
            className="underline hover:text-[#E2C47A] transition-colors underline-offset-4 lowercase"
          >
            {firmInfo.email}
          </a>
          <p className="text-[9px] text-white/40 max-w-xs leading-relaxed font-sans tracking-normal">
            Legal Disclaimer: Information on this website is for general legal awareness and does not constitute formal legal advice prior to an official consultation.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:items-end">
          <a
            href={firmInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#E2C47A] transition-colors underline-offset-4 uppercase"
          >
            Facebook Page
          </a>
          <a
            href={firmInfo.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-emerald-400 transition-colors underline-offset-4 uppercase"
          >
            WhatsApp Chamber
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
