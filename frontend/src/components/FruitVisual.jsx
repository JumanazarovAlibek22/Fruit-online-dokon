import React from 'react';

// Renders an inline, stylized, beautiful SVG for each fruit type based on its color or name
export default function FruitVisual({ name, color, size = 100 }) {
  const normalizedName = name.toLowerCase();

  // Color variables for gradient
  const primaryColor = color || '#10b981';
  const secondaryColor = shadeColor(primaryColor, -20);

  // Helper to darken colors for gradients
  function shadeColor(color, percent) {
    let R = parseInt(color.substring(1,3),16);
    let G = parseInt(color.substring(3,5),16);
    let B = parseInt(color.substring(5,7),16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R<255)?R:255;  
    G = (G<255)?G:255;  
    B = (B<255)?B:255;  

    R = (R<0)?0:R;
    G = (G<0)?0:G;
    B = (B<0)?0:B;

    const rHex = R.toString(16).padStart(2, '0');
    const gHex = G.toString(16).padStart(2, '0');
    const bHex = B.toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }

  // Apple (Olma)
  if (normalizedName.includes('olma')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="apple-grad" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#ff7e7e" />
            <stop offset="70%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </radialGradient>
        </defs>
        {/* Stem */}
        <path d="M50 30 C52 18 62 16 62 16" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        {/* Leaf */}
        <path d="M50 25 C58 12 70 20 50 25" fill="#10b981" />
        {/* Apple body */}
        <path d="M50 32 C35 30 20 40 22 62 C24 82 40 88 50 82 C60 88 76 82 78 62 C80 40 65 30 50 32 Z" fill="url(#apple-grad)" />
        {/* Highlight */}
        <ellipse cx="38" cy="48" rx="8" ry="5" transform="rotate(-30 38 48)" fill="white" fillOpacity="0.3" />
      </svg>
    );
  }

  // Banana (Banan)
  if (normalizedName.includes('banan')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="banana-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="80%" stopColor={primaryColor} />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
        </defs>
        {/* Banana body */}
        <path d="M22 25 C30 18 36 22 36 22 C48 35 52 55 42 75 C35 88 20 90 20 90 C20 90 28 80 28 66 C28 50 20 38 22 25 Z" fill="url(#banana-grad)" />
        {/* Secondary banana block for depth */}
        <path d="M35 30 C45 42 46 58 38 72 C32 82 22 84 22 84 C22 84 28 78 30 68 C32 54 28 42 35 30 Z" fill="#eab308" fillOpacity="0.5" />
        {/* Stem Tip */}
        <path d="M22 25 C20 22 23 18 25 18" stroke="#451a03" strokeWidth="5" strokeLinecap="round" />
        {/* Bottom Tip */}
        <circle cx="20" cy="90" r="3" fill="#451a03" />
      </svg>
    );
  }

  // Orange (Apelsin)
  if (normalizedName.includes('apelsin')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="orange-grad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="50%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </radialGradient>
        </defs>
        {/* Orange Body */}
        <circle cx="50" cy="55" r="32" fill="url(#orange-grad)" />
        {/* Texture points */}
        <circle cx="36" cy="40" r="1" fill="#ea580c" opacity="0.6" />
        <circle cx="64" cy="42" r="1" fill="#ea580c" opacity="0.6" />
        <circle cx="42" cy="70" r="1" fill="#ea580c" opacity="0.6" />
        <circle cx="58" cy="68" r="1" fill="#ea580c" opacity="0.6" />
        <circle cx="30" cy="55" r="1" fill="#ea580c" opacity="0.6" />
        <circle cx="70" cy="55" r="1" fill="#ea580c" opacity="0.6" />
        {/* Stem */}
        <path d="M50 23 C50 18 52 16 52 16" stroke="#451a03" strokeWidth="3" />
        {/* Leaf */}
        <path d="M50 20 C42 12 34 16 50 20 Z" fill="#15803d" />
        {/* Highlight */}
        <ellipse cx="40" cy="45" rx="6" ry="3" transform="rotate(-30 40 45)" fill="white" fillOpacity="0.4" />
      </svg>
    );
  }

  // Strawberry (Qulupnay)
  if (normalizedName.includes('qulupnay')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="strawberry-grad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="60%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </radialGradient>
        </defs>
        {/* Strawberry body */}
        <path d="M50 82 C55 82 72 65 74 48 C76 34 68 26 50 28 C32 26 24 34 26 48 C28 65 45 82 50 82 Z" fill="url(#strawberry-grad)" />
        {/* Calyx (leaves at top) */}
        <path d="M50 28 L40 18 L46 26 L30 22 L42 29 L50 22 L58 29 L70 22 L54 26 L60 18 Z" fill="#16a34a" />
        {/* Stem */}
        <path d="M50 20 C50 14 47 12 47 12" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        {/* Seeds */}
        <circle cx="42" cy="38" r="1.5" fill="#fef08a" />
        <circle cx="58" cy="38" r="1.5" fill="#fef08a" />
        <circle cx="36" cy="48" r="1.5" fill="#fef08a" />
        <circle cx="50" cy="48" r="1.5" fill="#fef08a" />
        <circle cx="64" cy="48" r="1.5" fill="#fef08a" />
        <circle cx="44" cy="58" r="1.5" fill="#fef08a" />
        <circle cx="56" cy="58" r="1.5" fill="#fef08a" />
        <circle cx="50" cy="68" r="1.5" fill="#fef08a" />
      </svg>
    );
  }

  // Watermelon (Tarvuz)
  if (normalizedName.includes('tarvuz')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="watermelon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        {/* Slice version of watermelon for delicious look */}
        {/* Green Outer Rind */}
        <path d="M15 45 C15 70 35 85 50 85 C65 85 85 70 85 45 Z" fill="url(#watermelon-grad)" />
        {/* Light Green Rind */}
        <path d="M19 45 C19 67 36 81 50 81 C64 81 81 67 81 45 Z" fill="#a7f3d0" />
        {/* Red flesh */}
        <path d="M23 45 C23 63 37 77 50 77 C63 77 77 63 77 45 Z" fill="#f43f5e" />
        {/* Flat cut top */}
        <path d="M15 45 H85 V43 H15 V45 Z" fill="#047857" />
        <path d="M23 45 H77 V44 H23 V45 Z" fill="#f43f5e" />
        {/* Seeds */}
        <circle cx="36" cy="52" r="2.5" fill="#1e293b" />
        <circle cx="64" cy="52" r="2.5" fill="#1e293b" />
        <circle cx="44" cy="62" r="2.5" fill="#1e293b" />
        <circle cx="56" cy="62" r="2.5" fill="#1e293b" />
        <circle cx="50" cy="70" r="2.5" fill="#1e293b" />
      </svg>
    );
  }

  // Grape (Uzum)
  if (normalizedName.includes('uzum')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Branch */}
        <path d="M50 20 C50 12 62 10 62 10" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 20 C42 16 34 16 34 16" fill="none" stroke="#15803d" strokeWidth="3" />
        {/* Grapes (Triangle grouping) */}
        {/* Row 1 (Top) */}
        <circle cx="38" cy="34" r="10" fill={primaryColor} />
        <circle cx="50" cy="32" r="10" fill={secondaryColor} />
        <circle cx="62" cy="34" r="10" fill={primaryColor} />
        {/* Row 2 */}
        <circle cx="44" cy="48" r="10" fill={secondaryColor} />
        <circle cx="56" cy="48" r="10" fill={primaryColor} />
        {/* Row 3 */}
        <circle cx="50" cy="62" r="10" fill={secondaryColor} />
        {/* Row 4 (Bottom) */}
        <circle cx="50" cy="74" r="8" fill={primaryColor} />
        
        {/* Details and highlights on grapes */}
        <circle cx="46" cy="44" r="2" fill="white" opacity="0.4" />
        <circle cx="52" cy="58" r="2" fill="white" opacity="0.4" />
        <circle cx="34" cy="30" r="2" fill="white" opacity="0.4" />
      </svg>
    );
  }

  // Pomegranate (Anor)
  if (normalizedName.includes('anor')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="pomegranate-grad" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="65%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </radialGradient>
        </defs>
        {/* Stem crown at top */}
        <path d="M50 25 L40 12 L46 24 L50 14 L54 24 L60 12 L50 25 Z" fill={primaryColor} />
        {/* Pomegranate body */}
        <circle cx="50" cy="56" r="30" fill="url(#pomegranate-grad)" />
        {/* Cut out preview inside for realism/aesthetic details */}
        <path d="M50 56 Q55 45 65 52 Q68 62 58 68 Q46 65 50 56 Z" fill="#991b1b" opacity="0.9" />
        <circle cx="56" cy="54" r="2.5" fill="#fca5a5" />
        <circle cx="60" cy="56" r="2" fill="#fca5a5" />
        <circle cx="58" cy="62" r="2.5" fill="#fca5a5" />
        {/* Highlight */}
        <ellipse cx="38" cy="46" rx="6" ry="3" transform="rotate(-30 38 46)" fill="white" fillOpacity="0.3" />
      </svg>
    );
  }

  // Peach (Shaftoli)
  if (normalizedName.includes('shaftoli')) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="peach-grad" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f87171" />
            <stop offset="100%" stopColor={primaryColor} />
          </radialGradient>
        </defs>
        {/* Stem */}
        <path d="M50 28 C50 18 55 14 55 14" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        {/* Leaf */}
        <path d="M50 24 C58 14 68 18 50 24" fill="#16a34a" />
        {/* Peach Body */}
        <circle cx="45" cy="56" r="28" fill="url(#peach-grad)" />
        <circle cx="55" cy="56" r="28" fill="url(#peach-grad)" />
        {/* Crease line */}
        <path d="M50 28 C48 45 48 74 50 84" stroke="#b91c1c" strokeWidth="2.5" opacity="0.3" strokeLinecap="round" />
        {/* Highlight */}
        <ellipse cx="36" cy="46" rx="6" ry="3" transform="rotate(-20 36 46)" fill="white" fillOpacity="0.4" />
      </svg>
    );
  }

  // Fallback - Generic Leaf/Fruit Shape
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="30" fill={primaryColor} />
      <path d="M50 25 C50 15 55 10 55 10" stroke="#78350f" strokeWidth="4" />
      <path d="M50 20 C60 5 70 15 50 20" fill="#10b981" />
      <circle cx="40" cy="45" r="6" fill="white" opacity="0.3" />
    </svg>
  );
}
