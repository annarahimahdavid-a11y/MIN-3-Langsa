interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  lightMode?: boolean;
}

export default function Logo({ size = 'md', showText = true, lightMode = false }: LogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  };

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${iconSizes[size]} rounded-full bg-white border-2 border-emerald-700 shadow-sm flex items-center justify-center p-1 relative flex-shrink-0`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer circle decoration */}
          <circle cx="50" cy="50" r="46" stroke="#047857" strokeWidth="3" strokeDasharray="3 3" />
          
          {/* Inner green shield/circle */}
          <circle cx="50" cy="50" r="41" fill="#f0fdf4" />
          
          {/* Leaf / Growth motif on top */}
          <path
            d="M50 16C50 16 58 24 58 33C58 39 54 44 50 46C46 44 42 39 42 33C42 24 50 16 50 16Z"
            fill="#059669"
          />
          <path
            d="M50 20C50 20 44 26 44 32C44 36 47 40 50 42C53 40 56 36 56 32C56 26 50 20 50 20Z"
            fill="#34d399"
          />
          
          {/* Open Book / Al-Qur'an motif */}
          <path
            d="M26 48C33 46 42 47 50 51C58 47 67 46 74 48V68C67 66 58 67 50 71C42 67 33 66 26 68V48Z"
            fill="#065f46"
          />
          <path
            d="M28 50C34 48 42 49 49 53V69C42 66 34 65 28 67V50Z"
            fill="#047857"
          />
          <path
            d="M72 50C66 48 58 49 51 53V69C58 66 66 65 72 67V50Z"
            fill="#10b981"
          />
          
          {/* Book Spine Center Line */}
          <line x1="50" y1="51" x2="50" y2="71" stroke="#fbbf24" strokeWidth="2.5" />
          
          {/* Star / Knowledge Accent */}
          <circle cx="50" cy="36" r="2.5" fill="#f59e0b" />
          
          {/* Text banner below */}
          <path
            d="M24 74C32 72 41 71 50 71C59 71 68 72 76 74L74 81C66 79 58 78 50 78C42 78 34 79 26 81L24 74Z"
            fill="#064e3b"
          />
          <text
            x="50"
            y="77.5"
            fontSize="5.5"
            fontWeight="bold"
            fill="#ffffff"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            letterSpacing="0.5"
          >
            MIN 3 LANGSA
          </text>
        </svg>
      </div>

      {showText && (
        <span
          className={`font-bold tracking-tight text-lg sm:text-xl ${
            lightMode ? 'text-white' : 'text-[#064e3b]'
          }`}
        >
          MIN 3 Langsa
        </span>
      )}
    </div>
  );
}
