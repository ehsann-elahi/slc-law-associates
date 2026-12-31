import { Phone, MessageCircle, Award, CheckCircle2 } from 'lucide-react';
import heroShafiq from '../assets/hero/hero-shafiq.jpg';
import heroJunaid from '../assets/hero/hero-junaid.jpg';
import heroFatherSon from '../assets/hero/hero-father-son.jpg';
import { leadershipTeam, firmInfo } from '../data/lawFirmData';

const imageMap = {
  shafiqPoster: { src: heroShafiq, pos: 'object-[74%_18%]' },
  junaidPortrait: { src: heroJunaid, pos: 'object-[72%_18%]' },
};

const Leadership = () => {
  return (
    <section
      id="leadership"
      className="bg-[#0A0A0C] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#c8a2530a_1px,transparent_1px),linear-gradient(to_bottom,#c8a2530a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 border border-[#C8A253]/30 rounded-full px-5 py-1.5 text-xs text-[#E2C47A] font-bold uppercase tracking-widest mb-6 bg-[#C8A253]/10 backdrop-blur-sm">
            <Award className="w-3.5 h-3.5" />
            Two Generations of Legal Authority
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-5 tracking-tight">
            Meet Our <span className="text-gold-gradient italic">Principal Advocates</span>
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed">
            Shafiq Law Chamber unites the unmatched 5-term Bar President legacy of Ch. Muhammad Shafiq Akram Gujjar with the dynamic Bar General Secretary leadership of Ch. Muhammad Junaid Shafiq Gujjar.
          </p>
        </div>

        {/* Flagship Advocate Cards (Adapting Reference Portfolio Projects.jsx) */}
        <div className="flex flex-col gap-8">
          {leadershipTeam.map((member, index) => (
            <div
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-[#E2C47A]/60 via-white/10 to-[#8E6D2F]/40 hover:from-[#E2C47A] hover:via-[#C8A253]/40 hover:to-[#C8A253]/70 transition-all duration-500 group"
            >
              <div className="rounded-[1.45rem] p-6 sm:p-8 lg:p-10 bg-[#101014]/95 backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Portrait Column */}
                <div className="lg:col-span-4">
                  <div className="w-full aspect-[4/3] sm:aspect-[4/5] rounded-2xl overflow-hidden border border-[#C8A253]/30 bg-[#0A0A0C] relative">
                    <img
                      src={imageMap[member.imageKey].src}
                      alt={member.name}
                      loading="lazy"
                      className={`w-full h-full object-cover ${imageMap[member.imageKey].pos} group-hover:scale-105 transition-transform duration-700`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Content Column */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#E2C47A] bg-[#C8A253]/12 px-3.5 py-1.5 rounded-full border border-[#C8A253]/30 mb-5">
                      {member.badge}
                    </span>

                    <div className="flex items-baseline gap-4 mb-2">
                      <span className="font-display text-5xl font-bold text-[#C8A253]/25 italic">
                        {member.number}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                        {member.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#C8A253] mb-5">
                      {member.title}
                    </p>

                    <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-7">
                      {member.description}
                    </p>

                    {/* Credentials Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {member.credentials.map((cred) => (
                        <div
                          key={cred}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85 bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C8A253] shrink-0" />
                          <span>{cred}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Actions */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${member.phoneRaw}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C8A253] to-[#A67F35] text-[#0A0A0C] text-xs sm:text-sm font-extrabold uppercase tracking-wider hover:from-[#E2C47A] hover:to-[#C8A253] transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      Call {member.phone}
                    </a>
                    <a
                      href={firmInfo.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/20 text-white text-xs sm:text-sm font-semibold hover:border-emerald-400/60 hover:text-emerald-300 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Chamber
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Father & Son Combined Heritage Banner */}
        <div
          data-aos="fade-up"
          className="mt-12 rounded-3xl overflow-hidden border border-[#C8A253]/35 bg-[#121216] p-4 sm:p-6 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 rounded-2xl overflow-hidden border border-[#C8A253]/25 bg-[#0A0A0C]">
              <img
                src={heroFatherSon}
                alt="Adv. Ch. Shafiq Akram Gujjar & Adv. Ch. Muhammad Junaid Shafiq Gujjar — Shafiq Law Chamber"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="md:col-span-5 p-2 sm:p-4">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E2C47A]">
                Unified Strength
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 mb-4 leading-tight">
                Backed by Decades of Bar Trust
              </h3>
              <p className="text-white/65 text-sm leading-relaxed mb-6">
                When you instruct SLC &amp; Law Associates, you don&apos;t hire a single lawyer—you gain the combined institutional standing of a 5-time Bar President and the sitting General Secretary of the Bar Association Gojra.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C8A253] text-[#E2C47A] text-xs font-extrabold uppercase tracking-wider hover:bg-[#C8A253] hover:text-[#0A0A0C] transition-all"
              >
                Schedule a Private Chamber Meeting
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
