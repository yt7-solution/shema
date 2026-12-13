import type {TranslationContent} from '@/lib/translations';
import FadeIn from './FadeIn';

interface ServicesSectionProps {
  t: TranslationContent;
}

export default function ServicesSection({t}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-32 md:pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{fontSize: 'clamp(3rem, 12vw, 160px)'}}
        >
          {t.services.heading}
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {t.services.items.map((service, index) => (
          <FadeIn
            key={service.number}
            as="article"
            delay={index * 0.1}
            y={30}
            className="border-b border-[#0C0C0C]/15 last:border-b-0 py-8 sm:py-10 md:py-12"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16">
              <span
                className="font-black tabular-nums leading-none text-[#0C0C0C] shrink-0 sm:w-[150px] md:w-[210px]"
                style={{fontSize: 'clamp(3rem, 10vw, 140px)'}}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                  style={{fontSize: 'clamp(1rem, 2.2vw, 2.1rem)'}}
                >
                  {service.title}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/65"
                  style={{fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)'}}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
