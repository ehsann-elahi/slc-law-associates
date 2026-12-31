import { Landmark } from 'lucide-react';
import dcMeeting1 from '../assets/gallery/dc-toba-tek-singh-1.jpg';
import judicialMeeting from '../assets/gallery/judicial-meeting.jpg';
import barCongrats from '../assets/gallery/bar-congratulations.jpg';
import municipalGojra from '../assets/gallery/municipal-committee-gojra.jpg';
import { trustReasons, galleryItems, courtsList } from '../data/lawFirmData';

const galleryImageMap = {
  dcMeeting1,
  judicialMeeting,
  barCongrats,
  municipalGojra,
};

const JudicialStanding = () => {
  return (
    <section
      id="standing"
      className="bg-gradient-to-b from-[#9E7830] via-[#866424] to-[#5B4216] pt-28 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Top Wave Divider (Adapting Reference Portfolio Experience.jsx) */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0C]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0A0A0C] mb-4 tracking-tight">
            Why Clients Trust Shafiq Law Chamber
          </h2>
          <p className="text-[#0A0A0C]/85 text-base md:text-lg font-semibold max-w-2xl mx-auto">
            Proven institutional leadership, respected judicial standing, and decades of dedicated criminal defense.
          </p>
        </div>

        {/* 3 Glassmorphic Trust Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-20">
          {trustReasons.map((item, index) => (
            <div
              key={item.role}
              data-aos="fade-up"
              data-aos-delay={index * 130}
              className="bg-[#0A0A0C]/88 backdrop-blur-md border border-[#E2C47A]/30 rounded-3xl p-8 hover:-translate-y-1.5 hover:bg-[#0A0A0C]/95 hover:shadow-[0_24px_50px_rgba(0,0,0,0.4)] transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6 gap-2">
                  <span className="text-[#E2C47A]/70 text-[11px] font-mono font-bold tracking-widest uppercase">
                    {item.duration}
                  </span>
                  <span className="bg-[#C8A253]/20 text-[#E2C47A] text-[10px] font-extrabold tracking-widest uppercase py-1 px-3 rounded-full border border-[#C8A253]/35">
                    {item.type}
                  </span>
                </div>

                <h3 className="font-display text-white text-2xl sm:text-3xl font-bold mb-1.5 leading-tight">
                  {item.role}
                </h3>
                <p className="text-[#E2C47A] text-xs font-extrabold tracking-widest uppercase mb-1">
                  {item.organization}
                </p>
                <p className="text-white/50 text-xs font-medium mb-6">{item.location}</p>

                <ul className="text-white/85 text-sm font-medium space-y-2 pl-4 list-disc mb-6">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-[11px] font-bold text-[#E2C47A] bg-[#C8A253]/12 rounded-full border border-[#C8A253]/25"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Official Judicial & Bar Standing Photo Gallery */}
        <div data-aos="fade-up" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#0A0A0C]/75">
                Institutional Presence
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0C] mt-1">
                Bar Leadership &amp; Official Engagements
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0A0A0C]/80 max-w-md">
              Active leadership representing the legal fraternity across Gojra, District Toba Tek Singh, and Faisalabad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryItems.map((photo, idx) => (
              <div
                key={photo.id}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="group bg-[#0A0A0C] rounded-2xl overflow-hidden border border-[#E2C47A]/30 shadow-2xl flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#15151A]">
                  <img
                    src={galleryImageMap[photo.imageKey]}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[#E2C47A] text-[10px] font-bold uppercase tracking-wider border border-[#C8A253]/40">
                    {photo.tag}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h4 className="font-display text-lg font-bold text-white leading-snug mb-1.5">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-white/65 leading-relaxed">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Courts & Jurisdictions Bar */}
        <div
          data-aos="fade-up"
          className="bg-[#0A0A0C]/90 border border-[#E2C47A]/35 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A253]/15 border border-[#C8A253]/40 flex items-center justify-center text-[#E2C47A] shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E2C47A]">
                Jurisdictions Practiced
              </p>
              <p className="font-display text-xl font-bold text-white">
                Representing Clients Across Punjab
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-2.5">
            {courtsList.map((court) => (
              <span
                key={court}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/85 text-xs font-semibold"
              >
                {court}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JudicialStanding;
