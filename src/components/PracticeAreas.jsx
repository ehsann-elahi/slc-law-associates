import { ArrowUpRight, Scale } from 'lucide-react';
import { practiceAreas } from '../data/lawFirmData';

const PracticeAreas = ({ onSelectCaseType }) => {
  const handleConsultClick = (title) => {
    if (onSelectCaseType) {
      onSelectCaseType(title);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="practice"
      className="bg-[#0A0A0C] pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Ambient Gold Glow Orbs (Adapting Reference Portfolio TechnicalSkills) */}
      <div className="absolute top-1/4 left-6 w-96 h-96 bg-[#C8A253]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-6 w-96 h-96 bg-[#8E6D2F]/12 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 border border-[#C8A253]/30 rounded-full px-5 py-1.5 text-xs text-[#E2C47A] font-bold uppercase tracking-widest mb-6 bg-[#C8A253]/10 backdrop-blur-sm">
            <Scale className="w-3.5 h-3.5" />
            Areas of Practice
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
            Specialized Legal <span className="text-gold-gradient italic">Representation</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Focused courtroom mastery in Criminal Litigation, Bail Matters, Trials, Appeals, Revision Petitions, and Constitutional Law across Punjab &amp; the Lahore High Court.
          </p>
        </div>

        {/* 6 Glassmorphic Practice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {practiceAreas.map((area, index) => (
            <div
              key={area.id}
              data-aos="fade-up"
              data-aos-delay={index * 90}
              className="group relative bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#C8A253]/50 hover:shadow-[0_20px_50px_rgba(200,162,83,0.12)] transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display text-4xl font-bold text-[#C8A253]/30 group-hover:text-[#E2C47A] transition-colors">
                    {area.number}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A253]/10 border border-[#C8A253]/25 text-[#E2C47A]">
                    {area.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#E2C47A] transition-colors">
                  {area.title}
                </h3>

                <p className="text-white/65 text-sm leading-relaxed mb-6">
                  {area.description}
                </p>

                {/* Highlight Chips */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {area.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Conversion Trigger */}
              <button
                type="button"
                onClick={() => handleConsultClick(area.title)}
                className="w-full py-3 px-4 rounded-xl border border-[#C8A253]/30 bg-[#C8A253]/10 text-[#E2C47A] text-xs font-bold uppercase tracking-wider flex items-center justify-between group-hover:bg-[#C8A253] group-hover:text-[#0A0A0C] transition-all duration-300 cursor-pointer"
              >
                <span>Consult on {area.title}</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
