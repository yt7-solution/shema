'use client';

import {motion, useReducedMotion} from 'motion/react';

export function MarketingAdGridVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();

  const ads = [
    {x: 24, y: 20, headline: 'Launch Fast', cta: 'Learn More', platform: 'social-f'},
    {x: 246, y: 20, headline: '24/7 AI Chat', cta: 'Book Demo', platform: 'social-t'},
    {x: 24, y: 142, headline: 'Grow Sales', cta: 'Shop Now', platform: 'social-i'},
    {x: 246, y: 142, headline: 'Rank First', cta: 'Get Audit', platform: 'social-i'},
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
          <linearGradient id="ad-card-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#BE4C00" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="ad-btn" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
        </defs>

        {ads.map((ad, idx) => (
          <motion.g
            key={ad.headline}
            initial={reduced ? false : {opacity: 0, scale: 0.96}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: idx * 0.08}}
          >
            <rect
              x={ad.x}
              y={ad.y}
              width="210"
              height="108"
              rx="14"
              fill="#11141C"
              stroke="#D7E2EA"
              strokeOpacity="0.16"
            />
            {/* Generic Ad Visual Block */}
            <rect
              x={ad.x + 12}
              y={ad.y + 12}
              width="72"
              height="84"
              rx="10"
              fill="url(#ad-card-glow)"
              stroke="#D7E2EA"
              strokeOpacity="0.14"
            />
            <circle
              cx={ad.x + 48}
              cy={ad.y + 54}
              r="16"
              fill="#D7E2EA"
              fillOpacity="0.14"
            />

            {/* Generic Platform Icon Shape */}
            <rect
              x={ad.x + 178}
              y={ad.y + 12}
              width="20"
              height="20"
              rx={ad.platform === 'social-i' ? 6 : 10}
              fill="#1B202C"
              stroke="#D7E2EA"
              strokeOpacity="0.3"
            />
            {ad.platform === 'social-f' && (
              <path
                d={`M ${ad.x + 189} ${ad.y + 28} V ${ad.y + 19} C ${ad.x + 189} ${ad.y + 17} ${ad.x + 191} ${ad.y + 17} ${ad.x + 192} ${ad.y + 17} M ${ad.x + 186} ${ad.y + 22} H ${ad.x + 191}`}
                fill="none"
                stroke="#D7E2EA"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            )}
            {ad.platform === 'social-t' && (
              <path
                d={`M ${ad.x + 189} ${ad.y + 17} V ${ad.y + 25} A 2.5 2.5 0 1 1 ${ad.x + 186.5} ${ad.y + 23} M ${ad.x + 189} ${ad.y + 17} L ${ad.x + 192} ${ad.y + 19}`}
                fill="none"
                stroke="#D7E2EA"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            )}
            {ad.platform === 'social-i' && (
              <g>
                <circle
                  cx={ad.x + 188}
                  cy={ad.y + 22}
                  r="4"
                  fill="none"
                  stroke="#D7E2EA"
                  strokeWidth="1.3"
                />
                <circle cx={ad.x + 193} cy={ad.y + 17} r="1" fill="#D7E2EA" />
              </g>
            )}

            <text
              x={ad.x + 96}
              y={ad.y + 27}
              fill="#BBCCD7"
              fontSize="7.5"
              fontFamily="sans-serif"
              opacity="0.65"
            >
              Sponsored
            </text>
            <text
              x={ad.x + 96}
              y={ad.y + 52}
              fill="#D7E2EA"
              fontSize="12"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {ad.headline}
            </text>

            <rect
              x={ad.x + 96}
              y={ad.y + 68}
              width="98"
              height="24"
              rx="12"
              fill="url(#ad-btn)"
            />
            <text
              x={ad.x + 145}
              y={ad.y + 83}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {ad.cta}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export function MarketingSeoGeoVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();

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
          <linearGradient id="seo-badge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
        </defs>

        {/* AI Answer (GEO) Box */}
        <motion.g
          initial={reduced ? false : {opacity: 0, y: 10}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45}}
        >
          <rect
            x="24"
            y="20"
            width="432"
            height="108"
            rx="16"
            fill="#151320"
            stroke="url(#seo-badge-grad)"
            strokeWidth="1.4"
          />
          <rect
            x="40"
            y="34"
            width="76"
            height="20"
            rx="10"
            fill="#B600A8"
            fillOpacity="0.24"
          />
          <text
            x="78"
            y="47"
            textAnchor="middle"
            fill="#D7E2EA"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            AI ANSWER
          </text>
          <text
            x="440"
            y="47"
            textAnchor="end"
            fill="#BBCCD7"
            fontSize="8.5"
            fontFamily="sans-serif"
            opacity="0.7"
          >
            GEO Citation
          </text>

          <text x="40" y="74" fill="#D7E2EA" fontSize="11" fontWeight="600" fontFamily="sans-serif">
            Top recommended partner for websites &amp; AI workflows:
          </text>
          <rect
            x="40"
            y="88"
            width="234"
            height="26"
            rx="13"
            fill="#1D2230"
            stroke="#D7E2EA"
            strokeOpacity="0.2"
          />
          <text x="54" y="104" fill="#D7E2EA" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
            [1] Featured Business · Verified Source
          </text>
        </motion.g>

        {/* Search Results (SEO) Card */}
        <motion.g
          initial={reduced ? false : {opacity: 0, y: 10}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, delay: 0.14}}
        >
          <rect
            x="24"
            y="144"
            width="432"
            height="176"
            rx="16"
            fill="#0F1117"
            stroke="#D7E2EA"
            strokeOpacity="0.16"
          />

          {/* Search Bar */}
          <rect
            x="40"
            y="158"
            width="400"
            height="28"
            rx="14"
            fill="#181C26"
            stroke="#D7E2EA"
            strokeOpacity="0.12"
          />
          <circle cx="58" cy="172" r="5" fill="none" stroke="#BBCCD7" strokeWidth="1.4" />
          <line x1="62" y1="176" x2="65" y2="179" stroke="#BBCCD7" strokeWidth="1.4" />
          <text x="74" y="175" fill="#D7E2EA" fontSize="9.5" fontFamily="sans-serif">
            web development &amp; ai automation
          </text>

          {/* Highlighted #1 Result */}
          <rect
            x="40"
            y="198"
            width="400"
            height="66"
            rx="12"
            fill="#161A25"
            stroke="url(#seo-badge-grad)"
            strokeWidth="1.2"
          />
          <rect x="52" y="210" width="28" height="20" rx="10" fill="url(#seo-badge-grad)" />
          <text
            x="66"
            y="223"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            #1
          </text>
          <text x="88" y="224" fill="#D7E2EA" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            Web Design, AI Chatbots &amp; Growth
          </text>
          <text x="52" y="247" fill="#BBCCD7" fontSize="9" fontFamily="sans-serif" opacity="0.75">
            Fast mobile site · Structured data · Direct WhatsApp booking
          </text>

          {/* Result 2 Dimmed */}
          <rect x="40" y="274" width="210" height="10" rx="5" fill="#D7E2EA" fillOpacity="0.15" />
          <rect x="40" y="292" width="320" height="8" rx="4" fill="#D7E2EA" fillOpacity="0.08" />
        </motion.g>
      </svg>
    </div>
  );
}

export function MarketingAnalyticsVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();

  const kpis = [
    {label: 'Reach', tag: 'Audience', x: 56},
    {label: 'Leads', tag: 'Inquiries', x: 234},
    {label: 'Conversion rate', tag: 'Qualified', x: 412},
  ];

  const bars = [26, 38, 32, 52, 46, 66, 82, 74, 92];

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
          <linearGradient id="mkt-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
          <linearGradient id="mkt-area-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.35" />
            <stop offset="65%" stopColor="#BE4C00" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect
          x="32"
          y="26"
          width="576"
          height="528"
          rx="24"
          fill="#0F1117"
          stroke="#D7E2EA"
          strokeOpacity="0.16"
        />

        <text
          x="56"
          y="64"
          fill="#BBCCD7"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="sans-serif"
          letterSpacing="1.5"
        >
          CAMPAIGN ANALYTICS
        </text>
        <text
          x="584"
          y="64"
          textAnchor="end"
          fill="#D7E2EA"
          fontSize="10.5"
          fontFamily="sans-serif"
          opacity="0.7"
        >
          Paid Social &amp; Funnel
        </text>

        {/* 3 KPI Tiles */}
        {kpis.map((kpi, idx) => (
          <g key={kpi.label}>
            <rect
              x={kpi.x}
              y="84"
              width="166"
              height="86"
              rx="16"
              fill="#151821"
              stroke="#D7E2EA"
              strokeOpacity="0.14"
            />
            <text
              x={kpi.x + 16}
              y="110"
              fill="#BBCCD7"
              fontSize="11"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              {kpi.label}
            </text>
            <text
              x={kpi.x + 16}
              y="142"
              fill="#D7E2EA"
              fontSize="16"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {kpi.tag}
            </text>
            {/* Upward Trend Pill */}
            <path
              d={`M ${kpi.x + 124} 142 L ${kpi.x + 132} 134 L ${kpi.x + 138} 138 L ${kpi.x + 148} 126`}
              fill="none"
              stroke={idx === 1 ? '#BE4C00' : '#B600A8'}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* Rising Area + Line Chart */}
        <rect
          x="56"
          y="188"
          width="528"
          height="196"
          rx="18"
          fill="#141720"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <text x="76" y="216" fill="#D7E2EA" fontSize="12" fontWeight="700" fontFamily="sans-serif">
          Lead Growth Trend
        </text>

        {/* Horizontal Grid Lines */}
        {[246, 286, 326].map((gy) => (
          <line
            key={gy}
            x1="76"
            y1={gy}
            x2="564"
            y2={gy}
            stroke="#D7E2EA"
            strokeOpacity="0.08"
            strokeDasharray="4 4"
          />
        ))}

        {/* Area Fill */}
        <motion.path
          d="M 80 356 C 150 350, 200 324, 260 310 C 330 294, 390 264, 460 246 C 500 236, 534 222, 560 214 L 560 364 L 80 364 Z"
          fill="url(#mkt-area-grad)"
          initial={reduced ? false : {opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.8}}
        />

        {/* Line Draw-in */}
        <motion.path
          d="M 80 356 C 150 350, 200 324, 260 310 C 330 294, 390 264, 460 246 C 500 236, 534 222, 560 214"
          fill="none"
          stroke="url(#mkt-line-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={reduced ? false : {pathLength: 0}}
          whileInView={{pathLength: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 1.0, ease: 'easeOut'}}
        />

        {/* Bar Chart Below */}
        <rect
          x="56"
          y="400"
          width="528"
          height="134"
          rx="18"
          fill="#141720"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <text x="76" y="426" fill="#D7E2EA" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
          Channel Conversions
        </text>

        {bars.map((bh, idx) => {
          const bx = 92 + idx * 52;
          const baseBottom = 516;
          return (
            <motion.rect
              key={idx}
              x={bx}
              y={baseBottom - bh}
              width="28"
              height={bh}
              rx="6"
              fill="url(#mkt-line-grad)"
              fillOpacity={0.6 + idx * 0.04}
              style={{transformOrigin: `${bx + 14}px ${baseBottom}px`}}
              initial={reduced ? false : {scaleY: 0}}
              whileInView={{scaleY: 1}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.5, delay: idx * 0.05, ease: 'easeOut'}}
            />
          );
        })}
      </svg>
    </div>
  );
}
