'use client';

import {motion, useReducedMotion} from 'motion/react';

export function WebStorefrontVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();
  const products = [
    {x: 28, title: 'Studio Kit', price: '$48'},
    {x: 174, title: 'Desk Lamp', price: '$64'},
    {x: 320, title: 'Audio Dock', price: '$32'},
  ];

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      dir="ltr"
      className="w-full h-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-[#D7E2EA]/15 overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #0C0C0C 0%, #151821 100%)',
      }}
    >
      <svg
        viewBox="0 0 480 270"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id="web-hero-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#BE4C00" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="web-cta-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
        </defs>

        {/* Browser Window */}
        <rect
          x="16"
          y="14"
          width="448"
          height="242"
          rx="14"
          fill="#0F1117"
          stroke="#D7E2EA"
          strokeOpacity="0.16"
        />

        {/* Browser Top Chrome */}
        <line
          x1="16"
          y1="42"
          x2="464"
          y2="42"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <circle cx="34" cy="28" r="4" fill="#646973" />
        <circle cx="48" cy="28" r="4" fill="#B600A8" fillOpacity="0.8" />
        <circle cx="62" cy="28" r="4" fill="#BE4C00" fillOpacity="0.8" />
        <rect
          x="110"
          y="20"
          width="260"
          height="16"
          rx="8"
          fill="#1A1E29"
          stroke="#D7E2EA"
          strokeOpacity="0.1"
        />
        <text
          x="240"
          y="31"
          textAnchor="middle"
          fill="#BBCCD7"
          fontSize="8.5"
          fontFamily="sans-serif"
          opacity="0.75"
        >
          shop.storefront.app
        </text>

        {/* Store Nav */}
        <text
          x="32"
          y="58"
          fill="#D7E2EA"
          fontSize="9"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="1"
        >
          STORE
        </text>
        <text x="328" y="58" fill="#BBCCD7" fontSize="8" fontFamily="sans-serif" opacity="0.75">
          NEW
        </text>
        <text x="366" y="58" fill="#BBCCD7" fontSize="8" fontFamily="sans-serif" opacity="0.75">
          CATALOG
        </text>
        <text x="422" y="58" fill="#D7E2EA" fontSize="8" fontWeight="600" fontFamily="sans-serif">
          CART (2)
        </text>

        {/* Hero Banner */}
        <rect
          x="28"
          y="68"
          width="424"
          height="64"
          rx="10"
          fill="url(#web-hero-glow)"
          stroke="#D7E2EA"
          strokeOpacity="0.15"
        />
        <text
          x="44"
          y="92"
          fill="#D7E2EA"
          fontSize="13"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          NEW SEASON ESSENTIALS
        </text>
        <text
          x="44"
          y="107"
          fill="#BBCCD7"
          fontSize="8.5"
          fontFamily="sans-serif"
          opacity="0.85"
        >
          Fast checkout built for mobile shoppers
        </text>
        <rect x="358" y="88" width="78" height="24" rx="12" fill="url(#web-cta-grad)" />
        <text
          x="397"
          y="103"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Shop Now
        </text>

        {/* 3-Column Product Grid */}
        {products.map((product, idx) => (
          <motion.g
            key={product.title}
            initial={reduced ? false : {opacity: 0, y: 8}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, delay: idx * 0.1}}
          >
            <rect
              x={product.x}
              y="142"
              width="132"
              height="102"
              rx="10"
              fill="#151821"
              stroke="#D7E2EA"
              strokeOpacity="0.14"
            />
            <rect
              x={product.x + 10}
              y="150"
              width="112"
              height="42"
              rx="7"
              fill="#1E2330"
            />
            <circle
              cx={product.x + 66}
              cy="171"
              r="12"
              fill="#D7E2EA"
              fillOpacity="0.14"
              stroke="#BBCCD7"
              strokeOpacity="0.4"
            />
            <text
              x={product.x + 10}
              y="207"
              fill="#D7E2EA"
              fontSize="9"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {product.title}
            </text>
            <text
              x={product.x + 122}
              y="207"
              textAnchor="end"
              fill="#BBCCD7"
              fontSize="9"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {product.price}
            </text>
            <rect
              x={product.x + 10}
              y="216"
              width="112"
              height="20"
              rx="10"
              fill="#D7E2EA"
              fillOpacity="0.1"
              stroke="#D7E2EA"
              strokeOpacity="0.28"
            />
            <text
              x={product.x + 66}
              y="229"
              textAnchor="middle"
              fill="#D7E2EA"
              fontSize="8"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              Add to cart
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export function WebMobileLandingVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();
  const features = ['Fast Load', 'Mobile UI', 'SEO Ready'];

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      dir="ltr"
      className="w-full h-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-[#D7E2EA]/15 overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #0C0C0C 0%, #151821 100%)',
      }}
    >
      <svg
        viewBox="0 0 480 340"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <radialGradient id="phone-ambient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#BE4C00" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="phone-cta" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
        </defs>

        <circle cx="240" cy="170" r="155" fill="url(#phone-ambient)" />

        <motion.g
          initial={reduced ? false : {opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.55}}
        >
          {/* Phone Outer Bezel */}
          <rect
            x="144"
            y="18"
            width="192"
            height="304"
            rx="28"
            fill="#0F1117"
            stroke="#D7E2EA"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          {/* Speaker Notch */}
          <rect x="212" y="28" width="56" height="6" rx="3" fill="#2A303D" />

          {/* Screen */}
          <rect
            x="154"
            y="42"
            width="172"
            height="268"
            rx="20"
            fill="#131620"
            stroke="#D7E2EA"
            strokeOpacity="0.1"
          />

          {/* Top Nav Dots */}
          <rect x="168" y="56" width="38" height="7" rx="3.5" fill="#D7E2EA" fillOpacity="0.7" />
          <line x1="292" y1="57" x2="310" y2="57" stroke="#BBCCD7" strokeWidth="1.5" />
          <line x1="292" y1="62" x2="310" y2="62" stroke="#BBCCD7" strokeWidth="1.5" />

          {/* Headline + Subtext */}
          <text
            x="240"
            y="102"
            textAnchor="middle"
            fill="#D7E2EA"
            fontSize="17"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            GROW ONLINE
          </text>
          <text
            x="240"
            y="120"
            textAnchor="middle"
            fill="#BBCCD7"
            fontSize="9"
            fontFamily="sans-serif"
            opacity="0.8"
          >
            Clean mobile pages built
          </text>
          <text
            x="240"
            y="133"
            textAnchor="middle"
            fill="#BBCCD7"
            fontSize="9"
            fontFamily="sans-serif"
            opacity="0.8"
          >
            for speed &amp; conversion
          </text>

          {/* Glowing CTA Button */}
          <rect x="180" y="150" width="120" height="32" rx="16" fill="url(#phone-cta)" />
          <text
            x="240"
            y="170"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            GET STARTED
          </text>

          {/* Small Feature Icons Row */}
          {features.map((label, idx) => {
            const cx = 182 + idx * 58;
            return (
              <g key={label}>
                <rect
                  x={cx - 22}
                  y="204"
                  width="44"
                  height="58"
                  rx="10"
                  fill="#1A1E2B"
                  stroke="#D7E2EA"
                  strokeOpacity="0.14"
                />
                <circle
                  cx={cx}
                  cy="223"
                  r="9"
                  fill="#B600A8"
                  fillOpacity="0.2"
                  stroke="#D7E2EA"
                  strokeOpacity="0.4"
                />
                <path
                  d={
                    idx === 0
                      ? `M ${cx - 3} 223 L ${cx + 1} 218 L ${cx} 223 L ${cx + 3} 223 L ${cx - 1} 228 Z`
                      : idx === 1
                        ? `M ${cx - 4} 220 H ${cx + 4} V 226 H ${cx - 4} Z`
                        : `M ${cx - 3} 223 L ${cx - 1} 225 L ${cx + 4} 220`
                  }
                  fill="none"
                  stroke="#D7E2EA"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x={cx}
                  y="249"
                  textAnchor="middle"
                  fill="#BBCCD7"
                  fontSize="7"
                  fontFamily="sans-serif"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Bottom Home Indicator */}
          <rect x="212" y="295" width="56" height="4" rx="2" fill="#D7E2EA" fillOpacity="0.25" />
        </motion.g>
      </svg>
    </div>
  );
}

export function WebLighthouseVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();
  const gauges = [
    {label: 'Performance', score: 99, ratio: 0.99, x: 112},
    {label: 'SEO', score: 100, ratio: 1, x: 250},
    {label: 'Accessibility', score: 98, ratio: 0.98, x: 388},
    {label: 'Best Practices', score: 100, ratio: 1, x: 526},
  ];
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      dir="ltr"
      className="w-full h-full rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-[#D7E2EA]/15 overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #0C0C0C 0%, #151821 100%)',
      }}
    >
      <svg
        viewBox="0 0 640 580"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
          <linearGradient id="desktop-banner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#BE4C00" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {/* Desktop Business Website Frame */}
        <rect
          x="32"
          y="26"
          width="576"
          height="312"
          rx="18"
          fill="#0F1117"
          stroke="#D7E2EA"
          strokeOpacity="0.18"
        />
        <line
          x1="32"
          y1="62"
          x2="608"
          y2="62"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <circle cx="56" cy="44" r="4.5" fill="#646973" />
        <circle cx="72" cy="44" r="4.5" fill="#B600A8" />
        <circle cx="88" cy="44" r="4.5" fill="#BE4C00" />
        <rect x="170" y="34" width="300" height="20" rx="10" fill="#181C26" />
        <text
          x="320"
          y="47"
          textAnchor="middle"
          fill="#BBCCD7"
          fontSize="9.5"
          fontFamily="sans-serif"
          opacity="0.75"
        >
          business.website.et
        </text>

        {/* Desktop Site Content */}
        <text x="58" y="92" fill="#D7E2EA" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          HOME
        </text>
        <text x="415" y="92" fill="#BBCCD7" fontSize="10" fontFamily="sans-serif" opacity="0.75">
          SERVICES
        </text>
        <text x="485" y="92" fill="#BBCCD7" fontSize="10" fontFamily="sans-serif" opacity="0.75">
          ABOUT
        </text>
        <text x="542" y="92" fill="#D7E2EA" fontSize="10" fontWeight="600" fontFamily="sans-serif">
          CONTACT
        </text>

        <rect
          x="56"
          y="108"
          width="528"
          height="118"
          rx="14"
          fill="url(#desktop-banner)"
          stroke="#D7E2EA"
          strokeOpacity="0.14"
        />
        <text x="80" y="148" fill="#D7E2EA" fontSize="22" fontWeight="800" fontFamily="sans-serif">
          DIGITAL GROWTH SYSTEMS
        </text>
        <text x="80" y="172" fill="#BBCCD7" fontSize="11.5" fontFamily="sans-serif" opacity="0.85">
          High-speed architecture tailored for mobile networks
        </text>
        <rect x="80" y="186" width="116" height="26" rx="13" fill="url(#gauge-grad)" />
        <text
          x="138"
          y="203"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          BOOK A CALL
        </text>

        {/* Two Feature Cards Inside Desktop Mockup */}
        <rect
          x="56"
          y="238"
          width="256"
          height="80"
          rx="12"
          fill="#151821"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <text x="76" y="266" fill="#D7E2EA" fontSize="12" fontWeight="700" fontFamily="sans-serif">
          Multi-Language Ready
        </text>
        <text x="76" y="286" fill="#BBCCD7" fontSize="10" fontFamily="sans-serif" opacity="0.7">
          English, Amharic, Arabic RTL
        </text>

        <rect
          x="328"
          y="238"
          width="256"
          height="80"
          rx="12"
          fill="#151821"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <text x="348" y="266" fill="#D7E2EA" fontSize="12" fontWeight="700" fontFamily="sans-serif">
          Search &amp; AI Optimized
        </text>
        <text x="348" y="286" fill="#BBCCD7" fontSize="10" fontFamily="sans-serif" opacity="0.7">
          Clean markup &amp; Schema.org data
        </text>

        {/* Performance Panel */}
        <rect
          x="32"
          y="360"
          width="576"
          height="194"
          rx="18"
          fill="#12151E"
          stroke="#D7E2EA"
          strokeOpacity="0.16"
        />

        <text
          x="56"
          y="394"
          fill="#D7E2EA"
          fontSize="13"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="1"
        >
          TECHNICAL AUDIT
        </text>

        {/* Loads in under 2s Badge */}
        <rect
          x="442"
          y="376"
          width="142"
          height="26"
          rx="13"
          fill="#BE4C00"
          fillOpacity="0.18"
          stroke="#BE4C00"
          strokeOpacity="0.65"
        />
        <text
          x="513"
          y="393"
          textAnchor="middle"
          fill="#D7E2EA"
          fontSize="10"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Loads in under 2s
        </text>

        {/* 4 Circular Score Gauges */}
        {gauges.map((g, idx) => (
          <g key={g.label}>
            <circle
              cx={g.x}
              cy="466"
              r={radius}
              fill="none"
              stroke="#D7E2EA"
              strokeOpacity="0.12"
              strokeWidth="6.5"
            />
            <motion.circle
              cx={g.x}
              cy="466"
              r={radius}
              fill="none"
              stroke="url(#gauge-grad)"
              strokeWidth="6.5"
              strokeLinecap="round"
              transform={`rotate(-90 ${g.x} 466)`}
              strokeDasharray={circumference}
              initial={
                reduced
                  ? {strokeDashoffset: circumference * (1 - g.ratio)}
                  : {strokeDashoffset: circumference}
              }
              whileInView={{strokeDashoffset: circumference * (1 - g.ratio)}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.9, delay: idx * 0.12, ease: 'easeOut'}}
            />
            <text
              x={g.x}
              y="472"
              textAnchor="middle"
              fill="#D7E2EA"
              fontSize="17"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {g.score}
            </text>
            <text
              x={g.x}
              y="524"
              textAnchor="middle"
              fill="#BBCCD7"
              fontSize="11"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              {g.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
