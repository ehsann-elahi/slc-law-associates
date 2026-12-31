import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { processContent } from '../data/lawFirmData';

const TagCard = ({ number, title, text, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!ref.current || !containerRef.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cardTopRelativeToContainer = cardRect.top - containerRect.top;
    const containerHeight = containerRect.height;

    const triggerY = cardTopRelativeToContainer + 50;
    const lineTipY = latest * containerHeight;

    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  return (
    <div
      ref={ref}
      data-aos={aosType || 'fade-up'}
      data-aos-delay={aosDelay}
      className={`w-full max-w-[330px] sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
        isActive
          ? 'bg-gradient-to-br from-[#0A0A0C] to-[#1A1610] border border-[#C8A253] shadow-[0_24px_60px_rgba(200,162,83,0.35)]'
          : 'bg-white border border-[#E5DEC9] shadow-[0_15px_40px_rgba(10,10,12,0.06)] hover:shadow-[0_20px_50px_rgba(10,10,12,0.12)]'
      }`}
    >
      {/* Brass Punch Pin */}
      <div
        className={`w-5 h-5 rounded-full absolute top-4 z-10 flex items-center justify-center border transition-colors duration-700 ${
          isActive
            ? 'bg-[#C8A253] border-[#E2C47A] shadow-[0_0_12px_rgba(200,162,83,0.7)]'
            : 'bg-gradient-to-br from-[#E5DEC9] to-[#FAF8F4] border-[#D1C5A5] shadow-inner'
        }`}
      >
        <div className="w-2 h-2 bg-[#0A0A0C] rounded-full opacity-30" />
      </div>

      {/* Inner Body */}
      <div
        className={`w-full h-full rounded-[1.5rem] mt-8 p-7 sm:p-8 flex flex-col min-h-[225px] transition-colors duration-700 ${
          isActive ? 'bg-[#C8A253]/12 border border-[#C8A253]/20' : 'bg-[#F4F0E6]'
        }`}
      >
        <span
          className={`font-display text-2xl font-bold mb-2 italic transition-colors duration-700 ${
            isActive ? 'text-[#E2C47A]' : 'text-[#8E6D2F]'
          }`}
        >
          {number}
        </span>

        <h3
          className={`font-display text-2xl sm:text-3xl font-bold mb-3 tracking-tight leading-tight transition-colors duration-700 ${
            isActive ? 'text-white' : 'text-[#0A0A0C]'
          }`}
        >
          {title}
        </h3>

        <p
          className={`text-sm leading-relaxed font-medium transition-colors duration-700 ${
            isActive ? 'text-white/80' : 'text-[#4A463D]'
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
};

const LegalProcess = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-[#FAF8F4] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8e6d2f12_1px,transparent_1px),linear-gradient(to_bottom,#8e6d2f12_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1320px]">
        {/* Header Content */}
        <div data-aos="fade-up" className="md:absolute top-10 left-0 md:w-[460px] z-20 mb-16 md:mb-0">
          <div className="inline-block border border-[#C8A253]/50 rounded-full px-5 py-1.5 text-xs text-[#8E6D2F] font-extrabold uppercase tracking-widest mb-7 shadow-sm bg-white">
            {processContent.badge}
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0A0A0C] leading-[1.06] mb-6 tracking-tight">
            {processContent.heading}
          </h2>
          <p className="text-[#4A463D] text-base md:text-lg max-w-sm font-medium leading-relaxed">
            {processContent.description}
          </p>
        </div>

        {/* Desktop Scroll-Drawn Animated Dashed SVG Path (Signature Reference Portfolio Mechanic) */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1320px] pointer-events-none z-0"
          viewBox="0 0 1000 1320"
          preserveAspectRatio="none"
        >
          <path
            d="M 650,220 C 400,320 200,420 300,650 C 400,830 750,780 700,1020"
            fill="none"
            stroke="#D6CCB5"
            strokeWidth="2.5"
            strokeDasharray="8 10"
          />

          <mask id="legal-path-mask">
            <motion.path
              d="M 650,220 C 400,320 200,420 300,650 C 400,830 750,780 700,1020"
              fill="none"
              stroke="white"
              strokeWidth="24"
              style={{ pathLength }}
            />
          </mask>

          <path
            d="M 650,220 C 400,320 200,420 300,650 C 400,830 750,780 700,1020"
            fill="none"
            stroke="#8E6D2F"
            strokeWidth="3"
            strokeDasharray="8 10"
            mask="url(#legal-path-mask)"
          />
        </svg>

        {/* Cards Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
          {/* Mobile Vertical Dashed Line (scoped strictly to cards, never crosses header text) */}
          <svg
            className="md:hidden absolute top-6 bottom-12 left-1/2 -translate-x-1/2 w-4 h-[calc(100%-4.5rem)] pointer-events-none z-0"
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
          >
            <path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="#D6CCB5"
              strokeWidth="4"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
            <mask id="legal-path-mask-mobile">
              <motion.path
                d="M 2,0 L 2,100"
                fill="none"
                stroke="white"
                strokeWidth="4"
                style={{ pathLength }}
                vectorEffect="non-scaling-stroke"
              />
            </mask>
            <path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="#8E6D2F"
              strokeWidth="4"
              strokeDasharray="4 6"
              mask="url(#legal-path-mask-mobile)"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {processContent.cards.map((card, index) => {
            const positions = [
              'md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-1 md:rotate-4',
              'md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-1 md:-rotate-4',
              'md:absolute md:top-[880px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3',
            ];
            const aosTypes = ['fade-left', 'fade-right', 'fade-left'];
            const aosDelays = ['100', '200', '300'];

            return (
              <TagCard
                key={card.number}
                number={card.number}
                title={card.title}
                text={card.text}
                className={positions[index]}
                aosType={aosTypes[index]}
                aosDelay={aosDelays[index]}
                pathLength={pathLength}
                containerRef={containerRef}
              />
            );
          })}

          <div
            data-aos="fade-in"
            data-aos-delay="500"
            className="hidden md:block absolute top-[1245px] left-[42%] font-display italic text-4xl font-bold text-[#8E6D2F] rotate-2"
          >
            {processContent.endText}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalProcess;
