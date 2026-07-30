import React from 'react';

// 0. Official Tamil Nadu Government Emblem
export const TNGovtEmblem: React.FC<{ className?: string; size?: number }> = ({ className = "w-16 h-16", size = 64 }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="tnTopArc" d="M 25, 100 A 75,75 0 1,1 175,100" />
        <path id="tnBottomArc" d="M 175, 100 A 75,75 0 0,1 25,100" />
        <linearGradient id="tnGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <linearGradient id="tnMaroonGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>
      </defs>

      {/* Outer Golden Laurel Ring */}
      <circle cx="100" cy="100" r="96" fill="#700000" stroke="#facc15" strokeWidth="5" />
      <circle cx="100" cy="100" r="76" fill="#fefce8" stroke="#ca8a04" strokeWidth="2" />

      {/* Center Temple Gopuram (Srivilliputhur Gopuram - Official TN Symbol) */}
      <g>
        {/* Gopuram Tower Base */}
        <path d="M 75,142 L 75,72 L 80,60 L 120,60 L 125,72 L 125,142 Z" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
        {/* Gopuram Levels */}
        <line x1="75" y1="84" x2="125" y2="84" stroke="#fef08a" strokeWidth="2" />
        <line x1="75" y1="98" x2="125" y2="98" stroke="#fef08a" strokeWidth="2" />
        <line x1="75" y1="112" x2="125" y2="112" stroke="#fef08a" strokeWidth="2" />
        <line x1="75" y1="126" x2="125" y2="126" stroke="#fef08a" strokeWidth="2" />
        
        {/* Door Entrance */}
        <path d="M 92,142 L 92,122 Q 100,116 108,122 L 108,142 Z" fill="#450a0a" />

        {/* Kalasams (Top Finials) */}
        <path d="M 82 60 Q 82 50 85 50 L 88 60 M 96 60 Q 96 46 100 46 Q 104 46 104 60 M 112 60 Q 115 50 118 50 L 118 60" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
        
        {/* Indian National Flag Banner Motif across base */}
        <rect x="50" y="142" width="100" height="4" fill="#f97316" />
        <rect x="50" y="146" width="100" height="4" fill="#ffffff" />
        <rect x="50" y="150" width="100" height="4" fill="#16a34a" />
        <circle cx="100" cy="148" r="2" fill="#1e3a8a" />
      </g>

      {/* Top Tamil Text - தமிழ்நாடு அரசு */}
      <text fill="#fef08a" fontSize="13" fontWeight="900" letterSpacing="0.8">
        <textPath href="#tnTopArc" startOffset="50%" textAnchor="middle">
          தமிழ்நாடு அரசு
        </textPath>
      </text>

      {/* Bottom Tamil Motto - வாய்மையே வெல்லும் */}
      <text fill="#ffffff" fontSize="10" fontWeight="900" letterSpacing="1">
        <textPath href="#tnBottomArc" startOffset="50%" textAnchor="middle">
          வாய்மையே வெல்லும்
        </textPath>
      </text>
    </svg>
  );
};

// 1. Tamil Nadu Silambam Committee (TSC) Logo
export const TSCLogo: React.FC<{ className?: string; size?: number }> = ({ className = "w-16 h-16", size = 64 }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="tscTopArc" d="M 25, 100 A 75,75 0 1,1 175,100" />
        <path id="tscBottomArc" d="M 175, 100 A 75,75 0 0,1 25,100" />
        <clipPath id="circleClip">
          <circle cx="100" cy="100" r="72" />
        </clipPath>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      
      {/* Outer Circle Green Border */}
      <circle cx="100" cy="100" r="95" fill="#ffffff" stroke="#15803d" strokeWidth="6" />
      <circle cx="100" cy="100" r="75" fill="none" stroke="#166534" strokeWidth="2" />
      
      {/* Center Sky & Temple Backdrop */}
      <g clipPath="url(#circleClip)">
        <rect x="20" y="20" width="160" height="160" fill="url(#skyGrad)" />
        
        {/* Temple Gopuram (Red/Orange Tower) */}
        <path d="M 82 145 L 82 70 L 87 60 L 113 60 L 118 70 L 118 145 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="1.5" />
        {/* Gopuram tiers */}
        <line x1="82" y1="80" x2="118" y2="80" stroke="#f97316" strokeWidth="2" />
        <line x1="82" y1="95" x2="118" y2="95" stroke="#f97316" strokeWidth="2" />
        <line x1="82" y1="110" x2="118" y2="110" stroke="#f97316" strokeWidth="2" />
        <line x1="82" y1="125" x2="118" y2="125" stroke="#f97316" strokeWidth="2" />
        {/* Kalasam peaks */}
        <path d="M 87 60 Q 87 52 90 52 L 92 60 M 96 60 Q 96 48 100 48 Q 104 48 104 60 M 108 60 Q 110 52 113 52 L 113 60" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
        
        {/* Silambam Fighter Left (Kicking stance with staff) */}
        <path d="M 52,110 Q 56,102 58,95 C 60,90 50,80 42,70 C 46,65 52,65 54,72 C 58,80 64,88 62,98 L 68,115 L 56,138 L 48,138 L 58,118 Z" fill="#0f172a" />
        <circle cx="56" cy="62" r="5" fill="#0f172a" />
        {/* Staff Left */}
        <line x1="32" y1="50" x2="98" y2="110" stroke="#000000" strokeWidth="3" strokeLinecap="round" />

        {/* Silambam Fighter Right (Lunge stance) */}
        <path d="M 148,115 Q 140,110 135,100 C 130,95 120,95 110,95 C 115,90 125,90 132,95 L 140,108 L 158,135 L 148,135 L 135,115 L 120,135 Z" fill="#0f172a" />
        <circle cx="122" cy="85" r="5" fill="#0f172a" />
        {/* Staff Right */}
        <line x1="92" y1="102" x2="160" y2="92" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
      </g>
      
      {/* Circular Text */}
      <text fill="#0f172a" fontSize="11" fontWeight="bold" letterSpacing="1.2">
        <textPath href="#tscTopArc" startOffset="50%" textAnchor="middle">
          TAMIL NADU
        </textPath>
      </text>

      <text fill="#0f172a" fontSize="10" fontWeight="bold" letterSpacing="1">
        <textPath href="#tscBottomArc" startOffset="50%" textAnchor="middle">
          SILAMBAM COMMITTEE
        </textPath>
      </text>

      {/* TSC Banner at bottom */}
      <rect x="75" y="146" width="50" height="20" rx="4" fill="#ffffff" stroke="#15803d" strokeWidth="1.5" />
      <text x="100" y="161" fill="#0f172a" fontSize="14" fontWeight="900" textAnchor="middle" letterSpacing="1">
        TSC
      </text>
    </svg>
  );
};

// 2. ECOSOC United Nations Logo
export const EcosocUnLogo: React.FC<{ className?: string; size?: number }> = ({ className = "w-16 h-16", size = 64 }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      {/* UN Blue Emblem */}
      <g fill="none" stroke="#009edb">
        {/* Outer Wreath - Left */}
        <path d="M 40,130 C 20,90 35,50 70,30 C 65,45 60,70 70,95 C 55,100 45,115 40,130 Z" fill="#009edb" stroke="none" />
        <path d="M 28,110 C 15,80 25,50 55,30 C 50,45 45,65 55,85 Z" fill="#009edb" stroke="none" />
        
        {/* Outer Wreath - Right */}
        <path d="M 160,130 C 180,90 165,50 130,30 C 135,45 140,70 130,95 C 145,100 155,115 160,130 Z" fill="#009edb" stroke="none" />
        <path d="M 172,110 C 185,80 175,50 145,30 C 150,45 155,65 145,85 Z" fill="#009edb" stroke="none" />

        {/* World Grid Circles */}
        <circle cx="100" cy="80" r="45" strokeWidth="2.5" />
        <circle cx="100" cy="80" r="32" strokeWidth="1.5" />
        <circle cx="100" cy="80" r="18" strokeWidth="1.5" />
        
        {/* Grid Lines */}
        <line x1="100" y1="35" x2="100" y2="125" strokeWidth="2" />
        <line x1="55" y1="80" x2="145" y2="80" strokeWidth="2" />
        <line x1="68" y1="60" x2="132" y2="100" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="68" y1="100" x2="132" y2="60" strokeWidth="1.5" strokeDasharray="3 2" />
      </g>
      
      {/* Bottom Text */}
      <text x="100" y="152" fill="#334155" fontSize="22" fontWeight="800" textAnchor="middle" letterSpacing="1.5">
        ECOSOC
      </text>
      <text x="100" y="172" fill="#64748b" fontSize="12" fontWeight="600" textAnchor="middle" letterSpacing="0.8">
        United Nations
      </text>
    </svg>
  );
};

// 3. Silambam Association of India (SAI) Logo
export const SAILogo: React.FC<{ className?: string; size?: number }> = ({ className = "w-16 h-16", size = 64 }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="saiArc" d="M 25, 105 A 75,75 0 1,1 175,105" />
      </defs>
      
      {/* Outer Circle */}
      <circle cx="100" cy="100" r="95" fill="#ffffff" stroke="#64748b" strokeWidth="4" />
      
      {/* Ashoka Chakra Wheel Background */}
      <circle cx="100" cy="90" r="55" fill="none" stroke="#16a34a" strokeWidth="3" />
      <circle cx="100" cy="90" r="45" fill="none" stroke="#0284c7" strokeWidth="1.5" />
      {/* Spokes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="90"
          x2={100 + 45 * Math.cos((i * 30 * Math.PI) / 180)}
          y2={90 + 45 * Math.sin((i * 30 * Math.PI) / 180)}
          stroke="#0284c7"
          strokeWidth="1.5"
        />
      ))}
      
      {/* Two Protected Silambam Practitioners */}
      {/* Left Fighter */}
      <g fill="#1e293b">
        <circle cx="62" cy="58" r="7" fill="#0284c7" /> {/* Blue Headguard */}
        <path d="M 55,66 L 70,66 L 72,90 L 52,90 Z" fill="#1e3a8a" /> {/* Blue Chestguard */}
        <path d="M 52,90 L 45,125 L 53,125 L 60,98 L 68,125 L 75,125 Z" fill="#0f172a" />
      </g>
      
      {/* Right Fighter */}
      <g fill="#1e293b">
        <circle cx="138" cy="58" r="7" fill="#dc2626" /> {/* Red Headguard */}
        <path d="M 130,66 L 145,66 L 148,90 L 128,90 Z" fill="#991b1b" /> {/* Red Chestguard */}
        <path d="M 128,90 L 122,125 L 130,125 L 138,98 L 146,125 L 154,125 Z" fill="#0f172a" />
      </g>
      
      {/* Crossed Staves */}
      <line x1="45" y1="108" x2="155" y2="72" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
      <line x1="155" y1="108" x2="72" y2="65" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
      
      {/* Top Arc Text */}
      <text fill="#ea580c" fontSize="10" fontWeight="900" letterSpacing="0.8">
        <textPath href="#saiArc" startOffset="50%" textAnchor="middle">
          SILAMBAM ASSOCIATION OF INDIA
        </textPath>
      </text>

      {/* Bottom SAI text */}
      <text x="100" y="172" fill="#1d4ed8" fontSize="22" fontWeight="900" textAnchor="middle" letterSpacing="1">
        SAI
      </text>
    </svg>
  );
};

// 4. International Silambam Committee (ISC) Logo
export const ISCLogo: React.FC<{ className?: string; size?: number }> = ({ className = "w-16 h-16", size = 64 }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="iscArc" d="M 25, 105 A 75,75 0 1,1 175,105" />
      </defs>
      
      {/* Red Ring Border */}
      <circle cx="100" cy="100" r="94" fill="#ffffff" stroke="#b91c1c" strokeWidth="5" />
      
      {/* Olympic Style 5 Intersecting Rings */}
      <g fill="none" strokeWidth="2">
        <circle cx="82" cy="55" r="10" stroke="#0284c7" />
        <circle cx="100" cy="55" r="10" stroke="#0f172a" />
        <circle cx="118" cy="55" r="10" stroke="#dc2626" />
        <circle cx="91" cy="62" r="10" stroke="#eab308" />
        <circle cx="109" cy="62" r="10" stroke="#16a34a" />
      </g>
      
      {/* Silambam Silhouette over World map */}
      <path d="M 50,110 C 60,95 80,90 100,90 C 120,90 140,95 150,110 C 135,120 115,122 100,122 C 85,122 65,120 50,110 Z" fill="#e2e8f0" stroke="#cbd5e1" />
      
      <g fill="#0284c7">
        <circle cx="70" cy="82" r="4" />
        <circle cx="130" cy="82" r="4" />
        <path d="M 66,88 L 74,88 L 78,110 L 62,110 Z" />
        <path d="M 126,88 L 134,88 L 138,110 L 122,110 Z" />
      </g>
      
      {/* Staves */}
      <line x1="50" y1="105" x2="150" y2="82" stroke="#b45309" strokeWidth="2.5" />
      
      {/* Top Arc Text */}
      <text fill="#0f172a" fontSize="10.5" fontWeight="900" letterSpacing="0.8">
        <textPath href="#iscArc" startOffset="50%" textAnchor="middle">
          INTERNATIONAL SILAMBAM COMMITTEE
        </textPath>
      </text>

      {/* ISC Red Center Text */}
      <text x="100" y="152" fill="#dc2626" fontSize="24" fontWeight="900" textAnchor="middle" letterSpacing="2">
        ISC
      </text>
    </svg>
  );
};
