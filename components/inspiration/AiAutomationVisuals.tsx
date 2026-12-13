'use client';

import {motion, useReducedMotion} from 'motion/react';

export function AiChatbotVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();

  const bubbles = [
    {
      sender: 'customer',
      y: 60,
      x: 196,
      w: 244,
      text: 'Hi, are you available this week?',
    },
    {
      sender: 'ai',
      y: 102,
      x: 36,
      w: 280,
      text: 'Yes! I can book a consultation today.',
    },
    {
      sender: 'customer',
      y: 144,
      x: 214,
      w: 226,
      text: 'Great, Thursday at 3:00 PM works.',
    },
    {
      sender: 'ai',
      y: 186,
      x: 36,
      w: 294,
      text: 'Booked for Thursday 3 PM. Invite sent!',
    },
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
          <linearGradient id="ai-bubble-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#BE4C00" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Chat Container */}
        <rect
          x="18"
          y="14"
          width="444"
          height="242"
          rx="16"
          fill="#0F1117"
          stroke="#D7E2EA"
          strokeOpacity="0.16"
        />

        {/* Header */}
        <line
          x1="18"
          y1="48"
          x2="462"
          y2="48"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <circle cx="40" cy="31" r="10" fill="url(#ai-bubble-accent)" stroke="#D7E2EA" strokeOpacity="0.35" />
        <rect x="35.5" y="27" width="9" height="8" rx="2" fill="none" stroke="#D7E2EA" strokeWidth="1.2" />
        <text
          x="58"
          y="34"
          fill="#D7E2EA"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Support Assistant
        </text>
        <text
          x="442"
          y="34"
          textAnchor="end"
          fill="#BBCCD7"
          fontSize="9"
          fontFamily="sans-serif"
          opacity="0.7"
        >
          24/7 Active
        </text>

        {/* 4 Chat Bubbles */}
        {bubbles.map((b, i) => {
          const isAi = b.sender === 'ai';
          return (
            <motion.g
              key={b.text}
              initial={reduced ? false : {opacity: 0, y: 8}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.4, delay: i * 0.16}}
            >
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height="32"
                rx="12"
                fill={isAi ? 'url(#ai-bubble-accent)' : '#1C202B'}
                stroke={isAi ? '#B600A8' : '#D7E2EA'}
                strokeOpacity={isAi ? 0.5 : 0.16}
              />
              <text
                x={b.x + 14}
                y={b.y + 19.5}
                fill="#D7E2EA"
                fontSize="10"
                fontWeight="500"
                fontFamily="sans-serif"
              >
                {b.text}
              </text>
            </motion.g>
          );
        })}

        {/* Typing Dots Indicator */}
        <rect
          x="36"
          y="226"
          width="54"
          height="20"
          rx="10"
          fill="#161A24"
          stroke="#D7E2EA"
          strokeOpacity="0.14"
        />
        {[0, 1, 2].map((dot) => (
          <motion.circle
            key={dot}
            cx={52 + dot * 11}
            cy="236"
            r="2.5"
            fill="#BBCCD7"
            animate={
              reduced
                ? {opacity: 0.7}
                : {opacity: [0.3, 1, 0.3], y: [0, -2, 0]}
            }
            transition={
              reduced
                ? undefined
                : {
                    duration: 1.1,
                    repeat: Infinity,
                    delay: dot * 0.2,
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}

export function AiWorkflowVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();

  const topNodes = [
    {x: 24, y: 58, w: 118, title: 'New Lead', sub: 'Web / Ads'},
    {x: 181, y: 58, w: 118, title: 'AI Qualify', sub: 'Instant Score', accent: true},
    {x: 338, y: 58, w: 118, title: 'CRM', sub: 'Auto Sync'},
  ];

  const bottomNodes = [
    {x: 248, y: 204, w: 180, title: 'WhatsApp Follow-up', sub: 'Smart Reply'},
    {x: 52, y: 204, w: 142, title: 'Booked', sub: 'Calendar Ready', accent: true},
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
        viewBox="0 0 480 340"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id="wf-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
        </defs>

        <text
          x="26"
          y="34"
          fill="#BBCCD7"
          fontSize="10"
          fontWeight="600"
          fontFamily="sans-serif"
          letterSpacing="1.5"
          opacity="0.7"
        >
          AUTOMATED LEAD WORKFLOW
        </text>

        {/* Animated Dashed Connector Paths */}
        <motion.path
          d="M 142 92 L 181 92 M 299 92 L 338 92 M 397 126 C 397 166, 338 166, 338 204 M 248 238 L 194 238"
          fill="none"
          stroke="url(#wf-glow)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
          animate={reduced ? undefined : {strokeDashoffset: [0, -24]}}
          transition={
            reduced
              ? undefined
              : {duration: 1.8, repeat: Infinity, ease: 'linear'}
          }
        />

        {/* Top Row Nodes */}
        {topNodes.map((node, idx) => (
          <motion.g
            key={node.title}
            initial={reduced ? false : {opacity: 0, y: 10}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: idx * 0.1}}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height="68"
              rx="14"
              fill="#151821"
              stroke={node.accent ? 'url(#wf-glow)' : '#D7E2EA'}
              strokeOpacity={node.accent ? 0.9 : 0.22}
              strokeWidth={node.accent ? 1.8 : 1}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 30}
              textAnchor="middle"
              fill="#D7E2EA"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + 48}
              textAnchor="middle"
              fill="#BBCCD7"
              fontSize="9"
              fontFamily="sans-serif"
              opacity="0.7"
            >
              {node.sub}
            </text>
          </motion.g>
        ))}

        {/* Bottom Row Nodes */}
        {bottomNodes.map((node, idx) => (
          <motion.g
            key={node.title}
            initial={reduced ? false : {opacity: 0, y: 10}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.4, delay: 0.3 + idx * 0.12}}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height="68"
              rx="14"
              fill="#151821"
              stroke={node.accent ? 'url(#wf-glow)' : '#D7E2EA'}
              strokeOpacity={node.accent ? 0.9 : 0.22}
              strokeWidth={node.accent ? 1.8 : 1}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 30}
              textAnchor="middle"
              fill="#D7E2EA"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + 48}
              textAnchor="middle"
              fill="#BBCCD7"
              fontSize="9"
              fontFamily="sans-serif"
              opacity="0.7"
            >
              {node.sub}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export function AiVoiceAgentVisual({ariaLabel}: {ariaLabel: string}) {
  const reduced = useReducedMotion();
  const waveHeights = [18, 34, 52, 28, 64, 44, 74, 36, 58, 78, 48, 66, 30, 56, 40, 24, 46, 20];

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
          <linearGradient id="voice-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#BE4C00" />
          </linearGradient>
          <radialGradient id="voice-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B600A8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect
          x="36"
          y="26"
          width="568"
          height="528"
          rx="24"
          fill="#0F1117"
          stroke="#D7E2EA"
          strokeOpacity="0.16"
        />

        {/* Call Screen Header */}
        <text
          x="64"
          y="64"
          fill="#BBCCD7"
          fontSize="11"
          fontWeight="600"
          fontFamily="sans-serif"
          letterSpacing="1.5"
        >
          AI VOICE RECEPTIONIST · ACTIVE CALL
        </text>
        <text
          x="576"
          y="64"
          textAnchor="end"
          fill="#D7E2EA"
          fontSize="12"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          00:42
        </text>

        {/* Caller Avatar */}
        <circle cx="320" cy="146" r="68" fill="url(#voice-glow)" />
        <circle
          cx="320"
          cy="146"
          r="38"
          fill="#171B26"
          stroke="url(#voice-accent)"
          strokeWidth="2"
        />
        {/* Generic Caller Icon */}
        <circle cx="320" cy="136" r="11" fill="none" stroke="#D7E2EA" strokeWidth="2" />
        <path
          d="M 301 162 C 304 150, 336 150, 339 162"
          fill="none"
          stroke="#D7E2EA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="320"
          y="206"
          textAnchor="middle"
          fill="#D7E2EA"
          fontSize="14"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Incoming Customer Call
        </text>

        {/* Animated Audio Waveform */}
        {waveHeights.map((h, idx) => {
          const bx = 148 + idx * 19;
          return (
            <motion.rect
              key={idx}
              x={bx}
              y={260 - h / 2}
              width="7"
              height={h}
              rx="3.5"
              fill="url(#voice-accent)"
              style={{transformOrigin: `${bx + 3.5}px 260px`}}
              animate={
                reduced
                  ? {scaleY: 1}
                  : {scaleY: [0.45, 1, 0.55, 0.9, 0.45]}
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 1.5,
                      repeat: Infinity,
                      delay: idx * 0.08,
                      ease: 'easeInOut',
                    }
              }
            />
          );
        })}

        {/* Live Transcript Lines */}
        <rect
          x="64"
          y="316"
          width="512"
          height="114"
          rx="16"
          fill="#151821"
          stroke="#D7E2EA"
          strokeOpacity="0.12"
        />
        <text x="84" y="344" fill="#BBCCD7" fontSize="11.5" fontFamily="sans-serif">
          <tspan fill="#646973" fontWeight="700">CALLER: </tspan>
          &quot;Hi, I need help setting up automated bookings.&quot;
        </text>
        <text x="84" y="374" fill="#D7E2EA" fontSize="11.5" fontFamily="sans-serif">
          <tspan fill="#B600A8" fontWeight="700">AI AGENT: </tspan>
          &quot;We can do that. Would Tuesday at 10 AM work?&quot;
        </text>
        <text x="84" y="404" fill="#BBCCD7" fontSize="11.5" fontFamily="sans-serif">
          <tspan fill="#646973" fontWeight="700">CALLER: </tspan>
          &quot;Yes, Tuesday at 10 AM is perfect.&quot;
        </text>

        {/* Appointment Booked Confirmation Card */}
        <motion.g
          initial={reduced ? false : {opacity: 0, y: 10}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, delay: 0.25}}
        >
          <rect
            x="64"
            y="448"
            width="512"
            height="78"
            rx="16"
            fill="#181523"
            stroke="url(#voice-accent)"
            strokeWidth="1.6"
          />
          <circle cx="106" cy="487" r="18" fill="url(#voice-accent)" />
          <path
            d="M 98 487 L 104 493 L 115 481"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="140" y="481" fill="#D7E2EA" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Appointment booked
          </text>
          <text x="140" y="503" fill="#BBCCD7" fontSize="11.5" fontFamily="sans-serif" opacity="0.8">
            Tuesday · 10:00 AM · Calendar confirmation sent
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
