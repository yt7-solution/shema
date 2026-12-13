import Image from 'next/image';
import {SITE_CONFIG} from '@/lib/site-config';
import type {TranslationContent} from '@/lib/translations';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';

interface AboutSectionProps {
  t: TranslationContent;
}

export default function AboutSection({t}: AboutSectionProps) {
  const {moonIcon, decorObject, legoIcon, decorGroup} =
    SITE_CONFIG.decorativeImages;

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0C0C0C]"
    >
      {/* Top-left decorative 3D moon */}
      <div className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[110px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <Image
            src={moonIcon.src}
            width={moonIcon.width}
            height={moonIcon.height}
            alt={t.about.imageAlts.moon}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-left decorative 3D object */}
      <div className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[95px] sm:w-[140px] md:w-[180px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <Image
            src={decorObject.src}
            width={decorObject.width}
            height={decorObject.height}
            alt={t.about.imageAlts.object}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-right decorative 3D lego icon */}
      <div className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[110px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <Image
            src={legoIcon.src}
            width={legoIcon.width}
            height={legoIcon.height}
            alt={t.about.imageAlts.lego}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-right decorative 3D group */}
      <div className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[120px] sm:w-[170px] md:w-[220px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <Image
            src={decorGroup.src}
            width={decorGroup.width}
            height={decorGroup.height}
            alt={t.about.imageAlts.group}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{fontSize: 'clamp(3rem, 12vw, 160px)'}}
          >
            {t.about.heading}
          </h2>
        </FadeIn>

        <div className="mt-10 sm:mt-14 md:mt-16">
          <AnimatedText
            text={t.about.body}
            dir={t.dir}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)]"
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton label={t.about.contactCta} />
        </div>
      </div>
    </section>
  );
}
