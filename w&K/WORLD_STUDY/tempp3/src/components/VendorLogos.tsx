import React from 'react';

// ─── Vendor & Partner Logos (Authentic, Crisp SVGs) ───────────────────────────

export function AWSLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AWS Logo">
      <path d="M31.2 33.3c-2.4 0-4.3-.6-5.7-1.8-1.4-1.2-2.1-2.9-2.1-5 0-2.3.8-4.1 2.3-5.3 1.5-1.2 3.6-1.8 6.2-1.8 1.9 0 3.7.3 5.4.9v-1.4c0-1.6-.4-2.8-1.2-3.6-.8-.8-2-1.2-3.6-1.2-1.6 0-3.3.4-5.1 1.2l-1.3-3.6c2.2-1 4.5-1.5 6.9-1.5 3 0 5.3.8 6.9 2.3 1.6 1.5 2.4 3.7 2.4 6.6v13.6h-4.3v-2.8c-1.7 2-3.8 3-6.5 3zm.6-3.8c1.6 0 3-.5 4.3-1.6v-4.1c-1.3-.5-2.7-.8-4.2-.8-1.6 0-2.8.3-3.7 1-.9.7-1.3 1.6-1.3 2.8 0 1 .3 1.8 1 2.3.7.5 1.6.7 2.9.7zM57.6 33h-4.4L45.4 12h4.8l5.2 14.8L60.6 12h4.7L57.6 33zm16.1.3c-2.6 0-4.8-.6-6.4-1.8l1.6-3.6c1.4.9 3.1 1.4 5 1.4 1.3 0 2.2-.3 2.9-.8.7-.5 1-1.2 1-2 0-.6-.2-1.1-.7-1.5-.5-.4-1.3-.8-2.6-1.2-2.1-.7-3.6-1.5-4.5-2.4s-1.4-2.1-1.4-3.6c0-1.9.7-3.4 2.2-4.6 1.5-1.2 3.5-1.7 6-1.7 2.1 0 4 .5 5.6 1.4l-1.5 3.6c-1.3-.8-2.8-1.1-4.4-1.1-1.2 0-2.1.3-2.7.8-.6.5-.9 1.1-.9 1.8 0 .6.2 1.1.7 1.4.5.4 1.4.8 2.7 1.2 2 .7 3.5 1.5 4.4 2.4s1.4 2.1 1.4 3.7c0 1.9-.8 3.5-2.3 4.7-1.5 1.3-3.7 1.9-6.5 1.9z" fill="#232f3e" />
      {/* Amazon Smile curve in vibrant amber/orange */}
      <path d="M79.2 44.5C69.7 51.5 56.4 55.2 43.1 55.2c-17.8 0-33.8-6.6-43.1-17.7-.7-.9-.2-2 .9-1.4 9.9 5.8 22.1 9.2 34.9 9.2 12.3 0 24.8-3.1 34.6-9.5.8-.5 1.8.3 1.2 1.2l-2.4 7.5z" fill="#ff9900" />
      <path d="M81.6 40.5c-.8-1-5.1-.5-7.7-.2-1 .1-1.2-.8-.2-1.3 5.8-3.4 11.2-1.2 11.9-.3.8 1.1-.3 6.9-5.7 10.9-.8.6-1.6.3-1.2-.5 1.2-2.1 3.7-7.6 2.9-8.6z" fill="#ff9900" />
    </svg>
  );
}

export function GoogleCloudLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 38" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Cloud Logo">
      {/* Cloud graphic */}
      <g transform="translate(0, 3)">
        <path d="M22.5 17.5c0-.4 0-.8-.1-1.2l3.4-2.6c.3-.2.4-.7.2-1l-3.2-5.5c-.2-.3-.6-.5-1-.3l-4 1.6c-.8-.6-1.8-1.2-2.8-1.6l-.6-4.3c-.1-.4-.4-.7-.8-.7h-6.4c-.4 0-.7.3-.8.7l-.6 4.3c-1 .4-1.9 1-2.8 1.6l-4-1.6c-.4-.2-.8 0-1 .3L-3.4 12.7c-.2.3-.1.8.2 1l3.4 2.6c-.1.4-.1.8-.1 1.2s0 .8.1 1.2l-3.4 2.6c-.3.2-.4.7-.2 1l3.2 5.5c.2.3.6.5 1 .3l4-1.6c.8.6 1.8 1.2 2.8 1.6l.6 4.3c.1.4.4.7.8.7h6.4c.4 0 .7-.3.8-.7l.6-4.3c1-.4 1.9-1 2.8-1.6l4 1.6c.4.2.8 0 1-.3l3.2-5.5c.2-.3.1-.8-.2-1l-3.4-2.6c.1-.4.1-.8.1-1.2z" fill="none" />
        {/* Google 4-color cloud */}
        <path d="M24 16.5a11 11 0 0 0-20.8-4.5A8.5 8.5 0 0 0 5 28.5h18.5a7.5 7.5 0 0 0 .5-12z" fill="#4285F4" opacity="0.15" />
        <path d="M14.5 5.5a11 11 0 0 1 9.5 5.5l-3.5 3.5a6.5 6.5 0 0 0-6-4c-3.1 0-5.8 2.1-6.6 5l-4.5-3.5A11 11 0 0 1 14.5 5.5z" fill="#EA4335" />
        <path d="M7.9 15A6.5 6.5 0 0 0 8 16.5c0 .6.1 1.1.3 1.6l-4.7 3.6A11 11 0 0 1 3.5 16.5c0-1.9.5-3.7 1.4-5.2l4.6 3.5c-.8.1-1.6.2-1.6.2z" fill="#FBBC05" />
        <path d="M14.5 27.5c3.2 0 6-1.5 7.7-3.8l-3.8-3.1a6.4 6.4 0 0 1-3.9 1.9c-2.7 0-5-1.7-5.9-4.1l-4.6 3.5c2 4 6.2 6.6 10.5 6.6z" fill="#34A853" />
        <path d="M24 16.5h-9.5v5h5.5c-.4 1.3-1.2 2.3-2.3 3l3.8 3.1c2.2-2.1 3.5-5.1 3.5-8.6 0-.8-.1-1.7-.3-2.5z" fill="#4285F4" />
      </g>
      {/* Google Cloud typography */}
      <text x="36" y="22" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600" fill="#202124">Google <tspan fontWeight="400" fill="#5f6368">Cloud</tspan></text>
    </svg>
  );
}

export function MicrosoftLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Microsoft Logo">
      {/* 4 Colored Tiles */}
      <rect x="0" y="3" width="12" height="12" fill="#F25022" />
      <rect x="14" y="3" width="12" height="12" fill="#7FBA00" />
      <rect x="0" y="17" width="12" height="12" fill="#00A4EF" />
      <rect x="14" y="17" width="12" height="12" fill="#FFB900" />
      {/* Microsoft Typography */}
      <text x="34" y="22" fontFamily="'Segoe UI', Inter, sans-serif" fontSize="16" fontWeight="600" fill="#5E5E5E" letterSpacing="-0.3px">
        Microsoft
      </text>
    </svg>
  );
}

export function IBMLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IBM Logo">
      <g fill="#0f62fe">
        {/* I */}
        <rect x="4" y="3" width="12" height="2.5" />
        <rect x="4" y="7" width="12" height="2.5" />
        <rect x="8.5" y="11" width="3" height="2.5" />
        <rect x="8.5" y="15" width="3" height="2.5" />
        <rect x="8.5" y="19" width="3" height="2.5" />
        <rect x="8.5" y="23" width="3" height="2.5" />
        <rect x="4" y="27" width="12" height="2.5" />
        {/* B */}
        <path d="M22 3h10a4 4 0 0 1 3 1.2v1.3H22V3zM22 7h13v2.5H22V7zM22 11h14v2.5H22V11zM22 15h11a3 3 0 0 1 3 2.5H22V15zM22 19h14v2.5H22V19zM22 23h13v2.5H22V23zM22 27h10a4 4 0 0 1 3-1.2v-1.3H22V27z" />
        {/* M */}
        <path d="M42 3h4l5 10 5-10h4v2.5h-2.5l-4.5 9.5-4.5-9.5H42V3zM42 7h2.5l3.5 7.5V7h3.5v7.5l3.5-7.5H60v2.5h-1.5v6H55v-4.5l-3 6.5-3-6.5V21h-3.5v-6H42V7zM42 27h3.5v-3H42v3zM56.5 27H60v-3h-3.5v3z" />
      </g>
    </svg>
  );
}

export function MetaLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meta Logo">
      {/* Infinity loop */}
      <path d="M23.5 8.2c-2.4-2.8-5.7-4.4-9.3-4.4-7.2 0-13 6-13 13.4 0 7.4 5.8 13.4 13 13.4 3.7 0 7.1-1.6 9.4-4.5 2.3 2.9 5.7 4.5 9.4 4.5 7.2 0 13-6 13-13.4 0-7.4-5.8-13.4-13-13.4-3.6 0-6.9 1.6-9.5 4.4zm-9.3 18.5c-4.9 0-8.9-4.2-8.9-9.5 0-5.2 4-9.5 8.9-9.5 2.7 0 5.2 1.3 6.8 3.5l-3.3 3.8a4.8 4.8 0 0 0-3.5-1.5c-2.1 0-3.8 1.7-3.8 3.7s1.7 3.7 3.8 3.7c1.4 0 2.6-.7 3.3-1.8l3.4 3.6c-1.8 2.5-4.2 4-6.7 4zm18.8 0c-2.5 0-4.9-1.5-6.7-4l3.4-3.6c.7 1.1 1.9 1.8 3.3 1.8 2.1 0 3.8-1.7 3.8-3.7s-1.7-3.7-3.8-3.7a4.8 4.8 0 0 0-3.5 1.5l-3.3-3.8c1.6-2.2 4.1-3.5 6.8-3.5 4.9 0 8.9 4.2 8.9 9.5 0 5.3-4 9.5-8.9 9.5z" fill="#0081FB" />
      <text x="49" y="22" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" fill="#1C2B33">
        Meta
      </text>
    </svg>
  );
}

export function MITLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 95 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MIT Logo">
      {/* 7 authentic vertical bars in MIT Cardinal red and Steel grey */}
      {/* M */}
      <rect x="2" y="4" width="5.5" height="24" fill="#A31F34" />
      <rect x="11" y="4" width="5.5" height="15" fill="#A31F34" />
      <rect x="20" y="4" width="5.5" height="24" fill="#A31F34" />
      {/* I */}
      <rect x="30" y="11" width="5.5" height="17" fill="#8A8B8C" />
      {/* T */}
      <rect x="40" y="4" width="5.5" height="17" fill="#A31F34" />
      <rect x="49" y="4" width="5.5" height="24" fill="#8A8B8C" />
      {/* Label text */}
      <text x="60" y="16" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="800" fill="#A31F34" letterSpacing="0.5px">PROFESSIONAL</text>
      <text x="60" y="24" fontFamily="Inter, sans-serif" fontSize="7" fontWeight="600" fill="#8A8B8C" letterSpacing="0.3px">EDUCATION</text>
    </svg>
  );
}

export function CaltechLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Caltech Logo">
      {/* Caltech Torch Crest */}
      <g transform="translate(2, 4)">
        <circle cx="12" cy="12" r="11" fill="#FF6C0C" opacity="0.1" />
        <path d="M12 2l3 5-3 3-3-3 3-5z" fill="#FF6C0C" />
        <path d="M9 10h6l-1 10h-4l-1-10z" fill="#D95300" />
        <circle cx="12" cy="12" r="11" stroke="#FF6C0C" strokeWidth="1.5" fill="none" />
      </g>
      <text x="30" y="18" fontFamily="Georgia, serif" fontSize="14" fontWeight="bold" fill="#FF6C0C" letterSpacing="0.2px">Caltech</text>
      <text x="30" y="26" fontFamily="Inter, sans-serif" fontSize="7" fontWeight="700" fill="#6B7280" letterSpacing="0.8px">CTME EXECUTIVE</text>
    </svg>
  );
}

export function PurdueLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 115 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Purdue Logo">
      {/* Purdue Motion P */}
      <g transform="translate(2, 3)">
        <path d="M4 2h10c5 0 8 3 8 7s-3 7-8 7H9v9H4V2zm5 10h5c2.5 0 4-1.2 4-3s-1.5-3-4-3H9v6z" fill="#C28E00" />
        <path d="M2 4h10c4 0 6 2 6 5s-2 5-6 5H6v9H2V4z" fill="#000000" opacity="0.15" />
      </g>
      <text x="28" y="18" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="900" fill="#1F2937" letterSpacing="0.5px">PURDUE</text>
      <text x="28" y="26" fontFamily="Inter, sans-serif" fontSize="6.5" fontWeight="600" fill="#C28E00" letterSpacing="0.8px">UNIVERSITY</text>
    </svg>
  );
}

export function WhartonLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 115 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wharton Logo">
      {/* Penn Shield */}
      <g transform="translate(2, 4)">
        <path d="M2 2h14v12c0 5-7 9-7 9s-7-4-7-9V2z" fill="#011F5B" />
        <path d="M5 5h8v4H5V5z" fill="#990000" />
        <path d="M9 10l-2 3h4l-2-3z" fill="#FFFFFF" />
      </g>
      <text x="24" y="18" fontFamily="Georgia, serif" fontSize="14" fontWeight="bold" fill="#011F5B">Wharton</text>
      <text x="24" y="26" fontFamily="Inter, sans-serif" fontSize="7" fontWeight="600" fill="#990000" letterSpacing="0.5px">ONLINE · PENN</text>
    </svg>
  );
}

export function PMILogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PMI Logo">
      {/* PMI Geometric shapes */}
      <g transform="translate(2, 4)">
        <rect x="0" y="0" width="10" height="10" fill="#FF5E00" />
        <circle cx="17" cy="5" r="5" fill="#4B0082" />
        <path d="M0 14h10l-5 9-5-9z" fill="#0099FF" />
        <rect x="12" y="14" width="10" height="9" rx="4.5" fill="#00C853" />
      </g>
      <text x="30" y="18" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="900" fill="#1E1B4B" letterSpacing="0.5px">PMI®</text>
      <text x="30" y="26" fontFamily="Inter, sans-serif" fontSize="6.5" fontWeight="700" fill="#FF5E00" letterSpacing="0.6px">AUTHORIZED PARTNER</text>
    </svg>
  );
}

export function ECCouncilLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 125 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EC-Council Logo">
      {/* EC-Council Shield */}
      <g transform="translate(2, 4)">
        <path d="M10 2l9 3v8c0 6-9 10-9 10S1 19 1 13V5l9-3z" fill="#C8102E" />
        <text x="10" y="16" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="900" fill="#FFFFFF" textAnchor="middle">EC</text>
      </g>
      <text x="27" y="18" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="800" fill="#C8102E">EC-Council</text>
      <text x="27" y="26" fontFamily="Inter, sans-serif" fontSize="6.5" fontWeight="600" fill="#4B5563" letterSpacing="0.6px">AUTHORIZED ATC</text>
    </svg>
  );
}

export function CompTIALogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CompTIA Logo">
      {/* Red Octagon */}
      <g transform="translate(2, 5)">
        <path d="M7 1h8l6 6v8l-6 6H7l-6-6V7l6-6z" fill="#DE1E27" />
        <path d="M11 6v10M6 11h10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <text x="29" y="19" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="900" fill="#DE1E27" letterSpacing="0.3px">CompTIA</text>
      <text x="29" y="27" fontFamily="Inter, sans-serif" fontSize="6.5" fontWeight="700" fill="#6B7280" letterSpacing="0.6px">AUTHORIZED PARTNER</text>
    </svg>
  );
}

export function IITKanpurLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 115 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IIT Kanpur Logo">
      <g transform="translate(2, 4)">
        <circle cx="12" cy="12" r="11" fill="#002D62" />
        <circle cx="12" cy="12" r="9" stroke="#E5A823" strokeWidth="1.2" fill="none" />
        <path d="M12 5l2 4 4-2-2 4 4 2-4 2 2 4-4-2-2 4-2-4-4 2 2-4-4-2 4-2-2-4 4 2z" fill="#E5A823" opacity="0.6" />
        <circle cx="12" cy="12" r="4" fill="#FFFFFF" />
      </g>
      <text x="29" y="18" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="800" fill="#002D62">IIT KANPUR</text>
      <text x="29" y="26" fontFamily="Inter, sans-serif" fontSize="6.5" fontWeight="600" fill="#D97706" letterSpacing="0.5px">CENTRE OF EXCELLENCE</text>
    </svg>
  );
}

// ─── Enterprise Client Logos ──────────────────────────────────────────────────

export function BoeingLogo({ className = 'h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Boeing Logo">
      <circle cx="14" cy="16" r="12" fill="#0033A0" />
      {/* Boeing Wing streak */}
      <path d="M6 16c4-6 12-7 16-3-5 1-10 4-13 8-1.5-1.5-2.5-3-3-5z" fill="#FFFFFF" />
      <path d="M10 20c4-2 9-2 13 1-4.5.5-9 0-13-1z" fill="#FFFFFF" />
      <text x="32" y="22" fontFamily="'Arial Black', sans-serif" fontSize="16" fontWeight="900" fill="#FFFFFF" fontStyle="italic" letterSpacing="0.5px">
        BOEING
      </text>
    </svg>
  );
}

export function ShellLogo({ className = 'h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shell Logo">
      {/* Pecten Shell */}
      <g transform="translate(2, 4)">
        <path d="M12 1a11 11 0 0 0-11 11c0 5 4 10 9 11l2-2 2 2c5-1 9-6 9-11A11 11 0 0 0 12 1z" fill="#FFD100" stroke="#DD1D21" strokeWidth="2" />
        <path d="M12 3v18M7 5l3 15M17 5l-3 15M3 10l6 11M21 10l-6 11" stroke="#DD1D21" strokeWidth="1.5" />
      </g>
      <text x="30" y="22" fontFamily="Futura, 'Trebuchet MS', sans-serif" fontSize="16" fontWeight="900" fill="#FFFFFF" letterSpacing="1px">
        SHELL
      </text>
    </svg>
  );
}

export function AccentureLogo({ className = 'h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 130 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Accenture Logo">
      {/* Accenture accent mark */}
      <text x="65" y="12" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="900" fill="#A100FF">&gt;</text>
      <text x="0" y="24" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" fill="#FFFFFF" letterSpacing="-0.3px">
        accenture
      </text>
    </svg>
  );
}

// ─── Official Examination & Certificate Badges ────────────────────────────────

export function PMICertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="url(#pmi-gold)" stroke="#D97706" strokeWidth="2" />
      <circle cx="32" cy="32" r="26" fill="#0F172A" />
      <circle cx="32" cy="32" r="23" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" fill="none" />
      <text x="32" y="25" textAnchor="middle" fill="#F59E0B" fontSize="7" fontWeight="900" letterSpacing="1px">OFFICIAL</text>
      <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">PMP®</text>
      <text x="32" y="44" textAnchor="middle" fill="#94A3B8" fontSize="6" fontWeight="700">EXAM PREP</text>
      <path d="M22 50l10 5 10-5v-3H22v3z" fill="#F59E0B" />
      <defs>
        <linearGradient id="pmi-gold" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#FDE68A" />
          <stop offset="0.5" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AWSCertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,2 58,17 58,47 32,62 6,47 6,17" fill="url(#aws-grad)" stroke="#FF9900" strokeWidth="2" />
      <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#1E293B" />
      <text x="32" y="24" textAnchor="middle" fill="#FF9900" fontSize="7" fontWeight="900" letterSpacing="0.8px">AWS CERTIFIED</text>
      <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">DevOps</text>
      <text x="32" y="45" textAnchor="middle" fill="#38BDF8" fontSize="7" fontWeight="700">PRO LEVEL</text>
      <defs>
        <linearGradient id="aws-grad" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#FF9900" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AzureCertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,2 58,17 58,47 32,62 6,47 6,17" fill="url(#azure-grad)" stroke="#0078D4" strokeWidth="2" />
      <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#0B192C" />
      <text x="32" y="23" textAnchor="middle" fill="#00A4EF" fontSize="6.5" fontWeight="900" letterSpacing="0.6px">MICROSOFT</text>
      <text x="32" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">Azure</text>
      <text x="32" y="44" textAnchor="middle" fill="#FBBF24" fontSize="6.5" fontWeight="800">EXPERT CERT</text>
      <defs>
        <linearGradient id="azure-grad" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#0078D4" />
          <stop offset="1" stopColor="#50E6FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SecurityCertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 2l24 9v22c0 16-24 29-24 29S8 49 8 33V11l24-9z" fill="url(#sec-grad)" stroke="#DC2626" strokeWidth="2" />
      <path d="M32 6l20 7v19c0 13-20 24-20 24S12 45 12 32V13l20-7z" fill="#0F172A" />
      <text x="32" y="25" textAnchor="middle" fill="#EF4444" fontSize="6" fontWeight="900" letterSpacing="1px">EC-COUNCIL</text>
      <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">CEH v13</text>
      <text x="32" y="46" textAnchor="middle" fill="#22C55E" fontSize="6.5" fontWeight="700">VERIFIED</text>
      <defs>
        <linearGradient id="sec-grad" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#DC2626" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CaltechCertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="url(#caltech-gold)" stroke="#EA580C" strokeWidth="2" />
      <circle cx="32" cy="32" r="26" fill="#1C1917" />
      <text x="32" y="22" textAnchor="middle" fill="#F97316" fontSize="6.5" fontWeight="900">CALTECH</text>
      <text x="32" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">CTME</text>
      <text x="32" y="43" textAnchor="middle" fill="#FDE047" fontSize="6" fontWeight="700">POST-GRAD</text>
      <defs>
        <linearGradient id="caltech-gold" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#FB923C" />
          <stop offset="0.5" stopColor="#EA580C" />
          <stop offset="1" stopColor="#9A3412" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PurdueCertBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="url(#purdue-gold)" stroke="#CA8A04" strokeWidth="2" />
      <circle cx="32" cy="32" r="26" fill="#0A0A0A" />
      <text x="32" y="22" textAnchor="middle" fill="#EAB308" fontSize="6.5" fontWeight="900">PURDUE</text>
      <text x="32" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">DATA SCI</text>
      <text x="32" y="43" textAnchor="middle" fill="#38BDF8" fontSize="6" fontWeight="700">& IBM CERT</text>
      <defs>
        <linearGradient id="purdue-gold" x1="0" y1="0" x2="64" y2="64">
          <stop stopColor="#FACC15" />
          <stop offset="0.5" stopColor="#CA8A04" />
          <stop offset="1" stopColor="#713F12" />
        </linearGradient>
      </defs>
    </svg>
  );
}
