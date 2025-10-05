import { useState } from "react";

export function BrandNameSection() {
  // Brand name hover state
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  const getLetterColor = (letterIndex: number) => {
    switch (hoveredWord) {
      case 'verified':
        // V, e, r (indices 0, 1, 2)
        return letterIndex <= 2 ? '#a83fff' : '#030213';
      case 'cloud':
        // c (index 3)
        return letterIndex === 3 ? '#a83fff' : '#030213';
      case 'address':
        // first a (index 4)
        return letterIndex === 4 ? '#f97316' : '#030213';
      case 'armour':
        // last a (index 5)
        return letterIndex === 5 ? '#22c55e' : '#030213';
      default:
        return '#030213';
    }
  };

  const vercaaLetters = ['V', 'e', 'r', 'c', 'a', 'a'];

  return (
    <section className="w-full bg-white py-8 lg:py-12">
      <div className="w-full px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        {/* Brand Name Section */}
        <div className="text-center">
          <div className="relative inline-block w-full max-w-full">
            <div 
              className="relative flex items-baseline gap-3 w-full text-center justify-center select-none flex-wrap"
              style={{ 
                fontFamily: 'Times, "Times New Roman", Georgia, serif'
              }}
            >
              {/* Brand Name: Vercaa */}
              <div 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight"
                style={{ 
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
                }}
              >
                {vercaaLetters.map((letter, index) => (
                  <span
                    key={`vercaa-${index}`}
                    style={{ color: getLetterColor(index) }}
                    className="transition-colors duration-200 ease-in-out"
                  >
                    {letter}
                  </span>
                ))}
              </div>

              {/* Definition */}
              <div 
                className="text-sm sm:text-base md:text-lg lg:text-xl text-[rgba(0,0,0,1)] leading-relaxed"
                style={{ 
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
                }}
              >
                <span className="mx-1"> /vɜːr-kɑː/</span>
                <span className="mx-1"></span>
                <span className="mx-1">the</span>
                <span> </span>
                <span
                  className="cursor-pointer hover:text-primary transition-colors duration-200 font-medium"
                  onMouseEnter={() => setHoveredWord('verified')}
                  onMouseLeave={() => setHoveredWord(null)}
                >
                <b>Ver</b>acity of
                </span>
                <span> </span>
                <span
                  className="cursor-pointer hover:text-primary transition-colors duration-200 font-medium"
                  onMouseEnter={() => setHoveredWord('cloud')}
                  onMouseLeave={() => setHoveredWord(null)}
                >
                  <b>c</b>loud
                </span>
                <span>,</span>
                <span> </span>
                <span
                  className="cursor-pointer hover:text-primary transition-colors duration-200 font-medium"
                  onMouseEnter={() => setHoveredWord('address')}
                  onMouseLeave={() => setHoveredWord(null)}
                >
                  <b>a</b>ddress
                </span>
                <span>, & </span>
                <span
                  className="cursor-pointer hover:text-primary transition-colors duration-200 font-medium"
                  onMouseEnter={() => setHoveredWord('armour')}
                  onMouseLeave={() => setHoveredWord(null)}
                >
                  <b>a</b>rmour
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}