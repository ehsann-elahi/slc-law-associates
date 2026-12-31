import { Scale, Gavel, ShieldCheck, Phone, Award } from 'lucide-react';
import heroShafiq from '../assets/hero/hero-shafiq.jpg';
import { firmInfo, legacyContent } from '../data/lawFirmData';

const LegacySection = () => {
  const pillarIcons = [Scale, Gavel, ShieldCheck];

  return (
    <section
      id="legacy"
      className="bg-gradient-to-br from-[#B89042] via-[#9E7830] to-[#6E511D] pt-24 pb-36 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Subtle Decorative Watermark Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-14 lg:gap-16 items-center lg:items-start relative z-20">
        {/* Left Side: Signature Drop-Bounce Hanging Advocate Credential Card */}
        <div className="flex flex-col items-center w-full lg:w-[340px] shrink-0 mt-8 lg:mt-0">
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard Ribbon */}
            <div className="absolute -top-36 left-1/2 w-4 h-44 bg-[#0A0A0C] transform -translate-x-1/2 shadow-inner z-0 border-x border-[#E2C47A]/40" />
            {/* Metallic Clasp */}
            <div className="absolute -top-7 left-1/2 w-7 h-12 bg-gradient-to-b from-[#E2C47A] to-[#8E6D2F] rounded border border-black/30 transform -translate-x-1/2 z-10 shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />

            {/* Official Credential Card */}
            <div className="bg-[#0D0D10] w-full max-w-[300px] rounded-2xl p-3.5 shadow-[0_25px_60px_rgba(0,0,0,0.55)] relative z-20 transform -rotate-2 hover:rotate-0 transition-transform duration-500 border border-[#E2C47A]/40">
              {/* Slot Cutout */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-[#0D0D10] rounded-t-xl transform -translate-x-1/2 flex justify-center items-center border-t border-x border-[#E2C47A]/30">
                <div className="w-8 h-1.5 bg-[#C8A253]/40 rounded-full" />
              </div>

              {/* Card Header */}
              <div className="flex items-center justify-between px-1 pb-2.5 pt-1 border-b border-white/10 mb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#E2C47A]">
                  Bar Association Gojra
                </span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[#C8A253]/20 text-[#E2C47A] border border-[#C8A253]/40">
                  5× PRESIDENT
                </span>
              </div>

              {/* Portrait */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-[#16161B] border border-[#C8A253]/30">
                <img
                  src={heroShafiq}
                  alt="Advocate Ch. Muhammad Shafiq Akram Gujjar — 5x Ex-President Bar Association Gojra"
                  className="w-full h-full object-cover object-[74%_18%]"
                />
              </div>

              {/* Card Footer */}
              <div className="mt-3 pt-2.5 border-t border-white/10 text-center">
                <p className="font-display text-lg font-bold text-white leading-tight">
                  Ch. Shafiq Akram Gujjar
                </p>
                <p className="text-[10px] text-[#E2C47A] uppercase tracking-widest font-semibold mt-0.5">
                  Advocate High Court
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Founding Legacy Story & 5-Term Presidency Timeline */}
        <div data-aos="fade-left" data-aos-delay="150" className="flex-1 text-[#0A0A0C]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0A0C]/15 border border-[#0A0A0C]/25 text-[#0A0A0C] text-xs font-extrabold uppercase tracking-widest mb-5">
            <Award className="w-4 h-4" />
            {legacyContent.badge}
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0A0A0C] leading-[1.08] mb-2">
            {legacyContent.name}
          </h2>
          <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.16em] text-[#0A0A0C]/80 mb-6">
            {legacyContent.roleHighlight} • {legacyContent.designation}
          </p>

          {/* 5-Term Bar Presidency Timeline Badges */}
          <div className="mb-7">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#0A0A0C]/70 mb-3">
              Elected President, Bar Association Gojra — Five Historic Terms
            </p>
            <div className="flex flex-wrap gap-2.5">
              {legacyContent.presidencyYears.map((year) => (
                <div
                  key={year}
                  className="px-4 py-2 rounded-xl bg-[#0A0A0C] text-[#E2C47A] font-display text-xl font-bold tracking-wider shadow-lg border border-[#E2C47A]/30 hover:scale-105 transition-transform"
                >
                  {year}
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <p
            className="text-base sm:text-lg font-medium leading-relaxed text-[#0A0A0C]/90 mb-8 max-w-3xl"
            dangerouslySetInnerHTML={{ __html: legacyContent.bio }}
          />

          {/* 3 Authority Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {legacyContent.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <div
                  key={pillar.title}
                  className="bg-[#0A0A0C]/90 text-white rounded-2xl p-5 border border-[#E2C47A]/30 shadow-xl hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C8A253]/15 border border-[#C8A253]/40 flex items-center justify-center text-[#E2C47A] mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#E2C47A] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Direct Senior Chamber Contact */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${firmInfo.phones.seniorRaw}`}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0A0A0C] text-[#E2C47A] font-bold text-sm hover:bg-[#1A1A20] shadow-xl transition-all"
            >
              <Phone className="w-4 h-4" />
              Direct Senior Chamber: {firmInfo.phones.seniorDisplay}
            </a>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0A0A0C]/75">
              {firmInfo.motto}
            </span>
          </div>
        </div>
      </div>

      {/* Signature Wave Divider Transitioning into Dark Practice Areas */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0C]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default LegacySection;
