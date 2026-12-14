
import React from 'react';

const resolveGlowColor = (color: string): string => {
  if (color.startsWith('#') && (color.length === 7 || color.length === 4)) {
    if (color.length === 7) return `${color}75`;
    return `${color}`;
  }
  return 'rgba(59, 130, 246, 0.48)';
};

// Enhanced wrapper for shiny, colourful, crisp-edge icons
const GlossyIconWrapper = ({
    children,
    color = "currentColor",
    style,
    ...props
}: React.SVGProps<SVGSVGElement> & { color?: string }) => {
  const glow = resolveGlowColor(color);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      shapeRendering="geometricPrecision"
      style={{
        filter: `drop-shadow(0 -0.6px 0 rgba(255,255,255,0.88)) drop-shadow(0 1.5px 2px rgba(15,23,42,0.24)) drop-shadow(0 0 8px ${glow}) saturate(1.28)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </svg>
  );
};

export const CalculatorIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f72585" {...props}>
    <rect x="4" y="2" width="16" height="20" rx="2" stroke="url(#calcGrad)"/>
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
    <defs>
        <linearGradient id="calcGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f72585" />
            <stop offset="100%" stopColor="#7209b7" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ScaleIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4cc9f0" {...props}>
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" stroke="url(#scaleGrad)"/>
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" stroke="url(#scaleGrad)"/>
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    <defs>
        <linearGradient id="scaleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4cc9f0" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CropIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff9f1c" {...props}>
    <path d="M6 2v14a2 2 0 0 0 2 2h14" stroke="url(#cropGrad)"/>
    <path d="M18 22V8a2 2 0 0 0-2-2H2" stroke="url(#cropGrad)"/>
    <defs>
        <linearGradient id="cropGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff9f1c" />
            <stop offset="100%" stopColor="#ffbf69" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PercentIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4361ee" {...props}>
    <line x1="19" y1="5" x2="5" y2="19" stroke="url(#percentGrad)"/>
    <circle cx="6.5" cy="6.5" r="2.5" stroke="url(#percentGrad)"/>
    <circle cx="17.5" cy="17.5" r="2.5" stroke="url(#percentGrad)"/>
    <defs>
        <linearGradient id="percentGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4361ee" />
            <stop offset="100%" stopColor="#3a0ca3" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DiyaLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <svg {...props} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="geometricPrecision" style={{ filter: 'drop-shadow(0 -0.8px 0 rgba(255,255,255,0.85)) drop-shadow(0 3px 8px rgba(255,153,51,0.52)) drop-shadow(0 2px 3px rgba(15,23,42,0.28)) saturate(1.22)' }}>
    <defs>
      <linearGradient id="logoSaffron" x1="24" y1="4" x2="24" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFBB77" />
        <stop offset="100%" stopColor="#FF9933" />
      </linearGradient>
      <linearGradient id="logoGreen" x1="24" y1="32" x2="24" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#128807" />
        <stop offset="100%" stopColor="#0a5404" />
      </linearGradient>
      <radialGradient id="logoGloss" cx="24" cy="24" r="15" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    <path d="M24 4C21 4 18 7 18 11C18 15 21 19 24 19C27 19 30 15 30 11C30 7 27 4 24 4Z" fill="url(#logoSaffron)" />
    <path d="M24 19C15 19 8 23 8 28C8 33 15 37 24 37C33 37 40 33 40 28C40 23 33 19 24 19Z" fill="white" stroke="#e2e8f0" strokeWidth="0.5" />
    <path d="M24 33C18 33 13 35 13 38C13 41 18 44 24 44C30 44 35 41 35 38C35 35 30 33 24 33Z" fill="url(#logoGreen)" />
    
    <circle cx="24" cy="28" r="4.5" stroke="#000080" strokeWidth="0.8" />
    <circle cx="24" cy="28" r="0.8" fill="#000080" />
    {[...Array(12)].map((_, i) => (
      <line 
        key={i} 
        x1="24" y1="28" 
        x2={24 + 4 * Math.cos((i * 30) * Math.PI / 180)} 
        y2={28 + 4 * Math.sin((i * 30) * Math.PI / 180)} 
        stroke="#000080" 
        strokeWidth="0.4" 
      />
    ))}

    <ellipse cx="24" cy="23" rx="12" ry="6" fill="url(#logoGloss)" />
  </svg>
));

export const OmIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#7209b7" {...props}>
    <path d="M10 3.2c-2.4 1.3-4 3.8-4.2 6.8-.3 4.2 2.2 8 6 9.5 4.2 1.7 9-1 10.7-5.3 1.7-4.2-.9-9-5.2-10.7-2.3-.9-4.9-1.3-7.3-1.3" stroke="url(#omGrad)" />
    <path d="M10 12h.1" stroke="#ff006e" />
    <path d="M16 4c-2.1 1-3.6 2.7-4 5" stroke="#3a86ff" />
    <defs>
        <linearGradient id="omGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7209b7" />
            <stop offset="100%" stopColor="#b5179e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const NamasteIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="M12 5.59S10 8 8 11.55C6 15 6 18 8.12 20.12S12 22 12 22" stroke="url(#namasteGrad)" />
    <path d="M12 5.59S14 8 16 11.55C18 15 18 18 15.88 20.12S12 22 12 22" stroke="url(#namasteGrad)" />
    <path d="M12 4.19v-2.4" />
    <path d="M9.1 4.19 7.7 2" />
    <path d="M14.9 4.19 16.3 2" />
    <defs>
        <linearGradient id="namasteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ffbe0b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4361ee" {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" fill="url(#sparkleFill)" stroke="#4361ee" />
    <defs>
        <linearGradient id="sparkleFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4361ee" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4cc9f0" stopOpacity="0.1" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ChatIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="url(#chatGrad)" />
    <defs>
        <linearGradient id="chatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const RobotIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#2ec4b6" {...props}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" stroke="url(#botGrad)" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" stroke="#ff006e" />
    <path d="M9 13v2" stroke="#ff006e" />
    <defs>
        <linearGradient id="botGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2ec4b6" />
            <stop offset="100%" stopColor="#20bf6b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const VideoIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <path d="m22 8-6 4 6 4V8Z" stroke="#ff006e" />
    <rect width="14" height="12" x="2" y="6" rx="2" stroke="url(#videoGrad)" />
    <defs>
        <linearGradient id="videoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#3a86ff" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CodeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff006e" {...props}>
    <polyline points="16 18 22 12 16 6" stroke="url(#codeGrad)" />
    <polyline points="8 6 2 12 8 18" stroke="url(#codeGrad)" />
    <defs>
        <linearGradient id="codeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff006e" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const SudarshanaChakraIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <circle cx="12" cy="12" r="10" stroke="url(#chakraGrad)" />
    <path d="M12 2v20M2 12h20" stroke="#fb5607" />
    <path d="m4.93 4.93 14.14 14.14M4.93 19.07 19.07 4.93" stroke="#fb5607" />
    <circle cx="12" cy="12" r="3" fill="#ffffff" stroke="#ffbe0b" />
    <defs>
        <linearGradient id="chakraGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffbe0b" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const VedaIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#e07a5f" {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#3d405b" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="url(#vedaGrad)" />
    <defs>
        <linearGradient id="vedaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e07a5f" />
            <stop offset="100%" stopColor="#81b29a" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const LayoutSidebarRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M15 3v18" stroke="#3a86ff" />
  </GlossyIconWrapper>
));

export const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <circle cx="12" cy="12" r="4" fill="#ffbe0b" stroke="#fb5607" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </GlossyIconWrapper>
));

export const MoonIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="url(#moonGrad)" stroke="#8338ec" />
    <defs>
        <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#8338ec" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <polygon points="5 3 19 12 5 21 5 3" fill="url(#playGrad)" />
    <defs>
        <linearGradient id="playGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#0d6305" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ArrowLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </GlossyIconWrapper>
));

export const HomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff9f1c" {...props}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="url(#homeGrad)" />
    <polyline points="9 22 9 12 15 12 15 22" />
    <defs>
        <linearGradient id="homeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff9f1c" />
            <stop offset="100%" stopColor="#ffbf69" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const FlowIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#9b5de5" {...props}>
    <rect width="6" height="6" x="3" y="3" rx="1" stroke="#f15bb5" />
    <rect width="6" height="6" x="15" y="3" rx="1" stroke="#00f5d4" />
    <rect width="6" height="6" x="9" y="15" rx="1" stroke="#00bbf9" />
    <path d="M6 9v3a3 3 0 0 0 3 3h0" stroke="#f15bb5" />
    <path d="M18 9v3a3 3 0 0 1-3 3h0" stroke="#00f5d4" />
  </GlossyIconWrapper>
));

export const BriefcaseIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#432818" {...props}>
    <rect width="20" height="14" x="2" y="7" rx="2" stroke="url(#briefGrad)" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke="#99582a" />
    <defs>
        <linearGradient id="briefGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#432818" />
            <stop offset="100%" stopColor="#bb9457" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const WrenchScrewdriverIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#6c757d" {...props}>
    <path d="m14.6 14.2 5.5 5.5a1.5 1.5 0 0 1-2.1 2.1l-5.5-5.5" stroke="#343a40" />
    <path d="M10 8c1 1 1 2.5 0 3.5l-3 3c-1 1-2.5 1-3.5 0-1-1-1-2.5 0-3.5l3-3c1-1 2.5-1 3.5 0Z" stroke="#4361ee" />
    <path d="M21 7c0-2-1.5-3.5-3.5-3.5S14 5 14 7s1.5 3.5 3.5 3.5" stroke="#ff006e" />
  </GlossyIconWrapper>
));

export const AnalyticsIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#006d77" {...props}>
    <path d="M3 3v18h18" stroke="#83c5be" />
    <path d="m19 9-5 5-4-4-3 3" stroke="#e29578" />
  </GlossyIconWrapper>
));

export const ClipboardListIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4895ef" {...props}>
    <rect width="16" height="18" x="4" y="4" rx="2" stroke="url(#clipGrad)" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="#4cc9f0" />
    <path d="M9 2h6" stroke="#4cc9f0" />
    <path d="M8 11h8" />
    <path d="M8 16h8" />
    <defs>
        <linearGradient id="clipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4895ef" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff7b00" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="#ffb700" />
    <circle cx="9" cy="7" r="4" stroke="#ff7b00" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="#ff8800" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#ff9500" />
  </GlossyIconWrapper>
));

export const InspectIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#344e41" {...props}>
    <circle cx="11" cy="11" r="8" stroke="url(#inspectGrad)" />
    <path d="m21 21-4.3-4.3" stroke="#a3b18a" />
    <defs>
        <linearGradient id="inspectGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#344e41" />
            <stop offset="100%" stopColor="#588157" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ApiIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M10 22v-6.5" stroke="#8d99ae" />
    <path d="M14 22v-4" stroke="#8d99ae" />
    <path d="M18 22V5" stroke="#2b2d42" />
    <path d="M22 22V3" stroke="url(#apiGrad)" />
    <path d="M6 22V9" stroke="#8d99ae" />
    <path d="M2 22v-2" stroke="#8d99ae" />
    <defs>
        <linearGradient id="apiGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ServerIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#1d3557" {...props}>
    <rect width="20" height="8" x="2" y="2" rx="2" stroke="url(#serverGrad)" />
    <rect width="20" height="8" x="2" y="14" rx="2" stroke="url(#serverGrad)" />
    <path d="M6 6h.01" stroke="#e63946" />
    <path d="M6 18h.01" stroke="#e63946" />
    <defs>
        <linearGradient id="serverGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d3557" />
            <stop offset="100%" stopColor="#457b9d" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const KeyIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb8500" {...props}>
    <circle cx="7.5" cy="15.5" r="5.5" stroke="url(#keyGrad)" />
    <path d="m21 2-9.6 9.6" />
    <path d="m15.5 7.5 3 3L22 7l-3-3" />
    <defs>
        <linearGradient id="keyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb8500" />
            <stop offset="100%" stopColor="#ffb703" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const UserCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <circle cx="12" cy="12" r="10" stroke="url(#userGrad)" />
    <circle cx="12" cy="10" r="3" />
    <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
    <defs>
        <linearGradient id="userGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const XIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </GlossyIconWrapper>
));

export const PaperclipIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </GlossyIconWrapper>
));

export const ArrowUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#FF9933" {...props}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </GlossyIconWrapper>
));

export const CopyIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#00b4d8" {...props}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" stroke="url(#copyGrad)" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" stroke="#90e0ef" />
    <defs>
        <linearGradient id="copyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#0077b6" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CheckCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </GlossyIconWrapper>
));

export const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </GlossyIconWrapper>
));

export const Trash2Icon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#d90429" {...props}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </GlossyIconWrapper>
));

export const BusIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f59e0b" {...props}>
    <path d="M8 6v6" />
    <path d="M15 6v6" />
    <path d="M2 12h20" />
    <path d="M4 18v3" />
    <path d="M20 18v3" />
    <path d="M3 6h18c1 0 2 1 2 2v10c0 1-1 2-2 2H3c-1 0-2-1-2-2V8c0-1 1-2 2-2z" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </GlossyIconWrapper>
));

export const BackpackIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3b82f6" {...props}>
    <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z" />
    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
    <path d="M8 10h8" />
  </GlossyIconWrapper>
));

export const AwardIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#eab308" {...props}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </GlossyIconWrapper>
));

export const LibraryIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8b5cf6" {...props}>
    <path d="m16 6 4 14" />
    <path d="M12 6v14" />
    <path d="M8 8v12" />
    <path d="M4 4v16" />
  </GlossyIconWrapper>
));

export const WalletIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#10b981" {...props}>
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
  </GlossyIconWrapper>
));

export const FileCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#6366f1" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="m9 15 2 2 4-4" />
  </GlossyIconWrapper>
));

export const BedIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ec4899" {...props}>
    <path d="M2 4v16" />
    <path d="M2 11h18v7" />
    <path d="M2 14h18" />
    <path d="M5 8v3" />
    <path d="M22 17v3" />
    <circle cx="7" cy="11" r="2" />
  </GlossyIconWrapper>
));

export const BoxIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#64748b" {...props}>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </GlossyIconWrapper>
));

export const CoffeeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#964b00" {...props}>
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" x2="6" y1="2" y2="4" />
    <line x1="10" x2="10" y1="2" y2="4" />
    <line x1="14" x2="14" y1="2" y2="4" />
  </GlossyIconWrapper>
));

export const ShellIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#333" {...props}>
    <path d="M12 2a10 10 0 0 0-10 10 10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z" />
    <path d="m8 10 2 2-2 2" />
    <line x1="12" x2="16" y1="14" y2="14" />
  </GlossyIconWrapper>
));

export const LayoutIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#6366f1" {...props}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path d="M9 21V9" />
  </GlossyIconWrapper>
));

export const LayoutGridIcon = LayoutIcon;


export const EditIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff9f1c" {...props}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </GlossyIconWrapper>
));

export const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </GlossyIconWrapper>
));

export const CompassIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0077b6" {...props}>
    <circle cx="12" cy="12" r="10" stroke="url(#compassGrad)" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#fb5607" stroke="#ffffff" strokeWidth="1" />
    <defs>
        <linearGradient id="compassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#023e8a" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const FileIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </GlossyIconWrapper>
));

export const DocsIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0077b6" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" stroke="url(#docsGrad)" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" stroke="#48cae4" />
    <line x1="8" y1="17" x2="16" y2="17" stroke="#48cae4" />
    <defs>
        <linearGradient id="docsGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#023e8a" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CodeXmlIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" stroke="#2b2d42" />
  </GlossyIconWrapper>
));

export const SettingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" stroke="url(#settingsGrad)" />
    <circle cx="12" cy="12" r="3" fill="#ffffff" />
    <defs>
        <linearGradient id="settingsGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const GlobeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0077b6" {...props}>
    <circle cx="12" cy="12" r="10" stroke="url(#globeGrad)" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="#48cae4" />
    <path d="M2 12h20" stroke="#48cae4" />
    <defs>
        <linearGradient id="globeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#00b4d8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PaletteIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff006e" {...props}>
    <circle cx="13.5" cy="6.5" r=".8" fill="#fb5607" />
    <circle cx="17.5" cy="10.5" r=".8" fill="#ffbe0b" />
    <circle cx="8.5" cy="7.5" r=".8" fill="#3a86ff" />
    <circle cx="8.5" cy="7.5" r=".8" fill="#3a86ff" />
    <circle cx="6.5" cy="12.5" r=".8" fill="#8338ec" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" stroke="url(#paletteGrad)" />
    <defs>
        <linearGradient id="paletteGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff006e" />
            <stop offset="100%" stopColor="#8338ec" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const RefreshCwIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke="url(#refreshGrad)" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke="url(#refreshGrad)" />
    <path d="M3 21v-5h5" />
    <defs>
        <linearGradient id="refreshGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#81b29a" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DatabaseIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0077b6" {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" stroke="url(#dbGrad)" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="url(#dbGrad)" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="#48cae4" />
    <defs>
        <linearGradient id="dbGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#00b4d8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ZapIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="url(#zapGrad)" />
    <defs>
        <linearGradient id="zapGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffbe0b" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ActivityIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="url(#actGrad)" />
    <defs>
        <linearGradient id="actGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const TerminalIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <polyline points="4 17 10 11 4 5" stroke="url(#termGrad)" />
    <line x1="12" x2="20" y1="19" y2="19" stroke="url(#termGrad)" />
    <defs>
        <linearGradient id="termGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const FileCodeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" stroke="url(#fileCodeGrad)" />
    <polyline points="14 2 14 8 20 8" stroke="url(#fileCodeGrad)" />
    <path d="M8 13l2 2-2 2" />
    <path d="M16 13l-2 2 2 2" />
    <defs>
        <linearGradient id="fileCodeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#8338ec" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MousePointerIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" stroke="url(#mouseGrad)" />
    <path d="M13 13l6 6" />
    <defs>
        <linearGradient id="mouseGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ExternalLinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" stroke="#ff006e" />
  </GlossyIconWrapper>
));

export const MicIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" fill="url(#micGrad)" stroke="#2b2d42" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="#d90429" />
    <line x1="12" y1="19" x2="12" y2="23" stroke="#8d99ae" />
    <line x1="8" y1="23" x2="16" y2="23" stroke="#8d99ae" />
    <defs>
        <linearGradient id="micGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MicOffIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <line x1="2" y1="2" x2="22" y2="22" stroke="#2b2d42" />
    <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" />
    <path d="M5 10v2a7 7 0 0 0 12 5" />
    <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </GlossyIconWrapper>
));

export const VideoOffIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <path d="M10.66 6H14a2 2 0 0 1 2 2v3.34l1 1L22 8v8" />
    <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.66" />
    <line x1="2" y1="2" x2="22" y2="22" stroke="#ef233c" />
  </GlossyIconWrapper>
));

export const ScreenShareIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" stroke="url(#screenGrad)" />
    <path d="M12 17v4" />
    <path d="M8 21h8" />
    <path d="m17 8 5-5" stroke="#fb5607" />
    <path d="M17 3h5v5" stroke="#fb5607" />
    <defs>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PhoneOffIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#d90429" {...props}>
    <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
    <line x1="2" y1="2" x2="22" y2="22" stroke="#2b2d42" />
  </GlossyIconWrapper>
));

export const PhoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="url(#phoneGrad)" />
    <defs>
        <linearGradient id="phoneGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#0d6305" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const Volume2Icon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="url(#volGrad)" stroke="#4cc9f0" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="#fb5607" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="#ff006e" />
    <defs>
        <linearGradient id="volGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0077b6" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" fill="url(#shieldFill)" stroke="#00b4d8" />
    <defs>
        <linearGradient id="shieldFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0077b6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#00b4d8" stopOpacity="0.05" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const WifiIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4cc9f0" {...props}>
    <path d="M5 12.55a11 11 0 0 1 14.08 0" stroke="#3a86ff" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" stroke="#4361ee" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" stroke="#4895ef" />
    <line x1="12" x2="12.01" y1="20" y2="20" stroke="#4cc9f0" />
  </GlossyIconWrapper>
));

export const MessageSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="url(#msgGrad)" />
    <defs>
        <linearGradient id="msgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#8338ec" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PuzzleIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <path d="M19.439 15.439a2.5 2.5 0 1 1-3.939-2.539 3.99 3.99 0 0 0-3.939-3.939 2.5 2.5 0 1 1-2.539-3.939A3.99 3.99 0 0 0 5.439 8.5 2.5 2.5 0 1 1 2 10.939V2c0 1.1.9 2 2 2h15.439a2 2 0 0 0 2-2v13.439z" stroke="url(#puzzleGrad)" />
    <defs>
        <linearGradient id="puzzleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffbe0b" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const WhatsAppIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" stroke="url(#waGrad)" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" stroke="#ffffff" strokeWidth="1.5" />
    <defs>
        <linearGradient id="waGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#25D366" />
            <stop offset="100%" stopColor="#128807" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MessengerIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0084FF" {...props}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="url(#messGrad)" />
    <path d="m10 13 2-2 2 2" stroke="#ffffff" strokeWidth="1.5" />
    <path d="m14 11-2 2-2-2" stroke="#ffffff" strokeWidth="1.5" />
    <defs>
        <linearGradient id="messGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0084FF" />
            <stop offset="100%" stopColor="#00D2FF" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const SlackIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4A154B" {...props}>
    <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" stroke="#36C5F0" />
    <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" stroke="#2EB67D" />
    <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z" stroke="#E01E5A" />
    <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z" stroke="#ECB22E" />
  </GlossyIconWrapper>
));

export const MegaphoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="m3 11 18-5v12L3 14v-3z" stroke="url(#megaGrad)" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" stroke="#ffbe0b" />
    <defs>
        <linearGradient id="megaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PaintBrushIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z" stroke="url(#brushGrad)" />
    <path d="m15 6.5-6.681 6.681a2 2 0 1 0 2.828 2.828L17.828 9.328" stroke="#3a86ff" />
    <defs>
        <linearGradient id="brushGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#00b4d8" {...props}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" stroke="url(#brainGrad)" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" stroke="url(#brainGrad)" />
    <path d="M12 13v9" stroke="#fb5607" />
    <defs>
        <linearGradient id="brainGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#0077b6" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const StrategyPyramidIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="M2.5 16.88a1 1 0 0 1-.36-1.33l8.6-14.4a1 1 0 0 1 1.72 0l8.6 14.4a1 1 0 0 1-.36 1.33l-7.38 4.35a1.8 1.8 0 0 1-1.76 0l-7.38-4.35z" stroke="url(#stratGrad)" />
    <defs>
        <linearGradient id="stratGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ffbe0b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DelegationIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#48cae4" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#0077b6" />
    <circle cx="8.5" cy="7" r="4" stroke="url(#delGrad)" />
    <line x1="18" y1="8" x2="23" y2="13" stroke="#ff006e" />
    <line x1="23" y1="8" x2="18" y2="13" stroke="#ff006e" />
    <defs>
        <linearGradient id="delGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#48cae4" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const HandshakeIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="M18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
    <path d="M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
    <path d="M2 17c0-2.2 1.8-4 4-4h4a4 4 0 0 1 4 4v2H2v-2Z" stroke="url(#handGrad)" />
    <path d="M14 17c0-2.2 1.8-4 4-4h4v6h-8v-2Z" stroke="url(#handGrad)" />
    <defs>
        <linearGradient id="handGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ffbe0b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ImageIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4cc9f0" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="url(#imgGrad)" />
    <circle cx="9" cy="9" r="2" stroke="#ff006e" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" stroke="#3a86ff" />
    <defs>
        <linearGradient id="imgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4cc9f0" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CalendarIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#10b981" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="url(#calGrad)" />
    <line x1="16" y1="2" x2="16" y2="6" stroke="url(#calGrad)" />
    <line x1="8" y1="2" x2="8" y2="6" stroke="url(#calGrad)" />
    <line x1="3" y1="10" x2="21" y2="10" stroke="url(#calGrad)" />
    <defs>
        <linearGradient id="calGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const HeadsetIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ec4899" {...props}>
    <path d="M3 11c0-4.97 4.03-9 9-9s9 4.03 9 9" stroke="url(#hsGrad)" />
    <rect x="2" y="11" width="4" height="6" rx="2" stroke="url(#hsGrad)" />
    <rect x="18" y="11" width="4" height="6" rx="2" stroke="url(#hsGrad)" />
    <path d="M22 17v1a2 2 0 0 1-2 2h-1" stroke="url(#hsGrad)" />
    <defs>
        <linearGradient id="hsGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#db2777" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const PresentationIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8b5cf6" {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" stroke="url(#prGrad)" />
    <path d="M8 21h8" stroke="url(#prGrad)" />
    <path d="M12 17v4" stroke="url(#prGrad)" />
    <path d="M7 8l2 2 4-4" stroke="url(#prGrad)" />
    <defs>
        <linearGradient id="prGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" stroke="url(#sendGrad)" />
    <defs>
        <linearGradient id="sendGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const GraduationCapIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f59e0b" {...props}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" stroke="url(#hGrad)" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" stroke="url(#hGrad)" />
    <defs>
        <linearGradient id="hGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const LayoutDashboardIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#6366f1" {...props}>
    <rect x="3" y="3" width="7" height="9" stroke="url(#ldGrad)" />
    <rect x="14" y="3" width="7" height="5" stroke="url(#ldGrad)" />
    <rect x="14" y="12" width="7" height="9" stroke="url(#ldGrad)" />
    <rect x="3" y="16" width="7" height="5" stroke="url(#ldGrad)" />
    <defs>
        <linearGradient id="ldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const BuildIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#6c757d" {...props}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z" stroke="url(#buildGrad)" />
    <defs>
        <linearGradient id="buildGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c757d" />
            <stop offset="100%" stopColor="#343a40" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DashboardIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="url(#dashGrad)" />
    <path d="M9 3v18" stroke="#4cc9f0" />
    <path d="M3 9h18" stroke="#4cc9f0" />
    <path d="M15 9v12" stroke="#4cc9f0" />
    <defs>
        <linearGradient id="dashGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#8338ec" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const BookOpenIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke="url(#bookGrad)" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="url(#bookGrad)" />
    <defs>
        <linearGradient id="bookGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const UserIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" stroke="url(#userGrad)" />
    <defs>
        <linearGradient id="userGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ClockIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4361ee" {...props}>
    <circle cx="12" cy="12" r="10" stroke="url(#clockGrad)" />
    <polyline points="12 6 12 12 16 14" stroke="#4895ef" />
    <defs>
        <linearGradient id="clockGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4361ee" />
            <stop offset="100%" stopColor="#3f37c9" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const UserPlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="20" x2="20" y1="8" y2="14" stroke="#38b000" />
    <line x1="23" x2="17" y1="11" y2="11" stroke="#38b000" />
  </GlossyIconWrapper>
));

export const TrendingUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4361ee" {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" stroke="url(#trendGrad)" />
    <polyline points="16 7 22 7 22 13" stroke="url(#trendGrad)" />
    <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4361ee" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MoneyIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <rect width="20" height="12" x="2" y="6" rx="2" stroke="url(#moneyGrad)" />
    <circle cx="12" cy="12" r="2" stroke="#38b000" />
    <path d="M6 12h.01M18 12h.01" stroke="#38b000" />
    <defs>
        <linearGradient id="moneyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#70e000" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const FileTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </GlossyIconWrapper>
));

export const UserCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <polyline points="17 11 19 13 23 9" stroke="#38b000" />
  </GlossyIconWrapper>
));

export const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" stroke="url(#bulbGrad)" />
    <path d="M9 18h6" stroke="#fb5607" />
    <path d="M10 22h4" stroke="#fb5607" />
    <defs>
        <linearGradient id="bulbGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffbe0b" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ThumbsUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" stroke="url(#thumbGrad)" />
    <defs>
        <linearGradient id="thumbGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const BuildingIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </GlossyIconWrapper>
));

export const MailIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" stroke="url(#mailGrad)" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="#d90429" />
    <defs>
        <linearGradient id="mailGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CrmIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#0096c7" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </GlossyIconWrapper>
));

export const GitHubIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#24292e" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </GlossyIconWrapper>
));

export const GitCommitIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f34f29" {...props}>
    <circle cx="12" cy="12" r="4" />
    <line x1="1.05" x2="8" y1="12" y2="12" />
    <line x1="16" x2="22.95" y1="12" y2="12" />
  </GlossyIconWrapper>
));

export const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="m9 18 6-6-6-6" />
  </GlossyIconWrapper>
));

export const CursorIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="url(#cursorFill)" stroke="#4361ee" />
    <path d="m13 13 6 6" />
    <defs>
        <linearGradient id="cursorFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4cc9f0" stopOpacity="0.05" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </GlossyIconWrapper>
));

export const TagIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l5 5a2 2 0 0 0 2.828 0l7.172-7.172a2 2 0 0 0 0-2.828l-5-5z" stroke="url(#tagGrad)" />
    <circle cx="7.5" cy="7.5" r=".5" fill="#fb5607" />
    <defs>
        <linearGradient id="tagGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const HistoryIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </GlossyIconWrapper>
));

export const StatusIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="url(#statusGrad)" />
    <defs>
        <linearGradient id="statusGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#38b000" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const DesktopIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="url(#deskGrad)" />
    <line x1="8" y1="21" x2="16" y2="21" stroke="#4cc9f0" />
    <line x1="12" y1="17" x2="12" y2="21" stroke="#4cc9f0" />
    <defs>
        <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4361ee" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const AutomationFlowIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f72585" {...props}>
    <rect x="2" y="6" width="6" height="6" rx="1" stroke="#4cc9f0" />
    <rect x="16" y="6" width="6" height="6" rx="1" stroke="#f72585" />
    <rect x="9" y="14" width="6" height="6" rx="1" stroke="#7209b7" />
    <path d="M8 9h8" stroke="#4361ee" />
    <path d="M12 9v5" stroke="#4361ee" />
  </GlossyIconWrapper>
));

export const AIWorkflowFlowIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#4361ee" {...props}>
    <circle cx="6" cy="6" r="3" stroke="#4cc9f0" />
    <circle cx="18" cy="6" r="3" stroke="#f72585" />
    <circle cx="12" cy="18" r="3" stroke="#7209b7" />
    <path d="M9 6h6" stroke="#4361ee" strokeDasharray="2 2" />
    <path d="M12 9v6" stroke="#4361ee" strokeDasharray="2 2" />
    <path d="M8 8l2 2" stroke="#4361ee" />
    <path d="M16 8l-2 2" stroke="#4361ee" />
  </GlossyIconWrapper>
));

export const AIAgentIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#7209b7" {...props}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" stroke="#4361ee" />
    <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="#f72585" stroke="none" />
    <path d="M12 6v2" stroke="#f72585" />
    <path d="M12 16v2" stroke="#f72585" />
    <path d="M6 12h2" stroke="#f72585" />
    <path d="M16 12h2" stroke="#f72585" />
  </GlossyIconWrapper>
));

export const PostgresqlIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#336791" {...props}>
    <path d="M12 2.5c-5.8 0-10.5 3.6-10.5 8 0 2.5 1.5 4.7 3.8 6.1-.2.8-.7 1.9-1.3 2.4 1.5 0 3.3-.6 4.3-1.4 1.1.3 2.4.5 3.7.5 5.8 0 10.5-3.6 10.5-8s-4.7-8-10.5-8z" stroke="#336791" />
    <path d="M12 7.5c2.5 0 4.5 1.6 4.5 3.5s-2 3.5-4.5 3.5-4.5-1.6-4.5-3.5 2-3.5 4.5-3.5z" fill="#336791" stroke="none" opacity="0.3" />
  </GlossyIconWrapper>
));

export const GoogleDriveIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#1FA463" {...props}>
    <path d="M7.6 19.3h8.8l4.4-7.6H12z" stroke="#FFC107" />
    <path d="M4.7 14.2L9.1 6.6h8.8l-4.4 7.6z" stroke="#1FA463" />
    <path d="M3.2 11.7l4.4 7.6 4.4-7.6L7.6 4.1z" stroke="#4285F4" />
  </GlossyIconWrapper>
));

export const ReactLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#61DAFB" {...props}>
    <circle cx="12" cy="12" r="2" fill="#61DAFB" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="url(#reactGrad)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" stroke="url(#reactGrad)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" stroke="url(#reactGrad)" />
    <defs>
        <linearGradient id="reactGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#61DAFB" />
            <stop offset="100%" stopColor="#21A1F1" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const NetworkIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#9b5de5" {...props}>
    <circle cx="12" cy="12" r="3" stroke="url(#networkGrad)" />
    <path d="M12 9V5" stroke="url(#networkGrad)" />
    <circle cx="12" cy="3" r="2" stroke="url(#networkGrad)" />
    <path d="M9 14l-3 4" stroke="url(#networkGrad)" />
    <circle cx="4" cy="20" r="2" stroke="url(#networkGrad)" />
    <path d="M15 14l3 4" stroke="url(#networkGrad)" />
    <circle cx="20" cy="20" r="2" stroke="url(#networkGrad)" />
    <defs>
        <linearGradient id="networkGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9b5de5" />
            <stop offset="100%" stopColor="#f15bb5" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const ReceiptIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1Z" stroke="url(#receiptGrad)"/>
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
    <path d="M12 17V7" />
    <defs>
        <linearGradient id="receiptGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#128807" />
            <stop offset="100%" stopColor="#38b000" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MonitorIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="url(#monitorGrad)" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <defs>
        <linearGradient id="monitorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const LayersIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" stroke="url(#layersGrad)" />
    <polyline points="2 17 12 22 22 17" stroke="url(#layersGrad)" />
    <polyline points="2 12 12 17 22 12" stroke="url(#layersGrad)" />
    <defs>
        <linearGradient id="layersGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const FilmIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#e63946" {...props}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M7 3v18" />
    <path d="M17 3v18" />
    <path d="M3 7h4" />
    <path d="M3 12h18" />
    <path d="M3 17h4" />
    <path d="M17 17h4" />
    <path d="M17 12h4" />
    <path d="M17 7h4" />
  </GlossyIconWrapper>
));

export const GamepadIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <line x1="6" x2="10" y1="12" y2="12" />
    <line x1="8" x2="8" y1="10" y2="14" />
    <line x1="15" x2="15.01" y1="13" y2="13" />
    <line x1="18" x2="18.01" y1="11" y2="11" />
    <rect width="20" height="12" x="2" y="6" rx="2" />
  </GlossyIconWrapper>
));

export const NewspaperIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <path d="M4 10h12" />
    <path d="M4 14h9" />
    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z" />
    <path d="M7 18H5" />
    <path d="M11 18H9" />
    <path d="M15 18h-2" />
  </GlossyIconWrapper>
));

export const HeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" stroke="url(#heartGrad)" />
    <defs>
        <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MapPinIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="url(#mapPinGrad)" />
    <circle cx="12" cy="10" r="3" stroke="#d90429" />
    <defs>
        <linearGradient id="mapPinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#d90429" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

// NEW ICONS FOR IT SERVICES
export const CloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#3a86ff" {...props}>
    <path d="M17.5 19c0-1.7-1.3-3-3-3h-1.1c-.2-2.3-2.1-4-4.4-4-2.5 0-4.5 2-4.5 4.5 0 .2 0 .3.1.5C2.8 17.6 1.5 19.1 1.5 21 1.5 23.2 3.3 25 5.5 25h12c2.2 0 4-1.8 4-4 0-1.1-.4-2.1-1-2.9-.6.5-1.3.9-2 .9z" transform="translate(-1.5, -6)" stroke="url(#cloudGrad)" />
    <defs>
        <linearGradient id="cloudGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a86ff" />
            <stop offset="100%" stopColor="#4cc9f0" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const SmartphoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="url(#phoneGrad)" />
    <line x1="12" y1="18" x2="12.01" y2="18" stroke="#ff006e" strokeWidth="3" />
    <defs>
        <linearGradient id="phoneGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#3a86ff" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CpuIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2" stroke="url(#cpuGrad)" />
    <rect x="9" y="9" width="6" height="6" fill="#fb5607" opacity="0.2" />
    <path d="M9 1h6" />
    <path d="M9 23h6" />
    <path d="M1 9v6" />
    <path d="M23 9v6" />
    <defs>
        <linearGradient id="cpuGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ff006e" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const TruckIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#64748b" {...props}>
    <rect x="1" y="3" width="15" height="13" rx="2" stroke="url(#truckGrad)" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" stroke="url(#truckGrad)" />
    <circle cx="5.5" cy="18.5" r="2.5" stroke="#334155" />
    <circle cx="18.5" cy="18.5" r="2.5" stroke="#334155" />
    <defs>
        <linearGradient id="truckGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const CreditCardIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#10b981" {...props}>
    <rect x="2" y="5" width="20" height="14" rx="2" stroke="url(#cardGrad)" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <defs>
        <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const BellIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#fb5607" {...props}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="url(#bellGrad)" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <defs>
        <linearGradient id="bellGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb5607" />
            <stop offset="100%" stopColor="#ffbe0b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MenuIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#475569" {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </GlossyIconWrapper>
));

export const ShoppingBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ff006e" {...props}>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="url(#bagGrad)" />
    <line x1="3" y1="6" x2="21" y2="6" stroke="url(#bagGrad)" />
    <path d="M16 10a4 4 0 0 1-8 0" stroke="url(#bagGrad)" />
    <defs>
        <linearGradient id="bagGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff006e" />
            <stop offset="100%" stopColor="#ffbe0b" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const GiftIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#8338ec" {...props}>
    <polyline points="20 12 20 22 4 22 4 12" stroke="url(#giftGrad)" />
    <rect x="2" y="7" width="20" height="5" stroke="url(#giftGrad)" />
    <line x1="12" x2="12" y1="22" y2="7" stroke="url(#giftGrad)" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" stroke="url(#giftGrad)" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" stroke="url(#giftGrad)" />
    <defs>
        <linearGradient id="giftGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8338ec" />
            <stop offset="100%" stopColor="#3a86ff" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const MusicIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#f15bb5" {...props}>
    <path d="M9 18V5l12-2v13" stroke="url(#musicGrad)" />
    <circle cx="6" cy="18" r="3" stroke="url(#musicGrad)" />
    <circle cx="18" cy="16" r="3" stroke="url(#musicGrad)" />
    <defs>
        <linearGradient id="musicGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f15bb5" />
            <stop offset="100%" stopColor="#9b5de5" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ffbe0b" {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#starGrad)" stroke="url(#starGrad)" />
    <defs>
        <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffbe0b" />
            <stop offset="100%" stopColor="#fb5607" />
        </linearGradient>
    </defs>
  </GlossyIconWrapper>
));

export const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#10b981" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </GlossyIconWrapper>
));

export const AlertCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#ef233c" {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </GlossyIconWrapper>
));

export const RefreshCcwIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#128807" {...props}>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </GlossyIconWrapper>
));

export const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = React.memo((props) => (
  <GlossyIconWrapper color="#10b981" {...props}>
    <polyline points="20 6 9 17 4 12" />
  </GlossyIconWrapper>
));

