import { useEffect, useState } from "react";

export function DynamicBackground() {
  const [animationPhase, setAnimationPhase] = useState(0);

  // Golden ratio constant
  const PHI = 1.618;
  
  // Logo colors
  const colors = {
    purple: '#a83fff',
    orange: '#ff6b35',
    green: '#10b981'
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 3);
    }, 8000); // 8 seconds per phase (PHI * 5 seconds)
    
    return () => clearInterval(interval);
  }, []);

  // Golden ratio based positioning
  const goldenPositions = {
    primary: { x: 61.8, y: 38.2 }, // PHI percentage positioning
    secondary: { x: 38.2, y: 61.8 },
    tertiary: { x: 23.6, y: 76.4 } // PHI^2 percentage
  };

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient background */}
      <div 
        className="absolute inset-0 opacity-[0.02] transition-all duration-[8000ms] ease-in-out"
        style={{
          background: `
            radial-gradient(
              circle at ${goldenPositions.primary.x}% ${goldenPositions.primary.y}%, 
              ${colors.purple} 0%, 
              transparent 50%
            ),
            radial-gradient(
              circle at ${goldenPositions.secondary.x}% ${goldenPositions.secondary.y}%, 
              ${colors.orange} 0%, 
              transparent 50%
            ),
            radial-gradient(
              circle at ${goldenPositions.tertiary.x}% ${goldenPositions.tertiary.y}%, 
              ${colors.green} 0%, 
              transparent 50%
            )
          `,
          transform: `rotate(${animationPhase * 120}deg) scale(${1 + animationPhase * 0.1})`
        }}
      />

      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        {/* Purple orb */}
        <div 
          className="absolute w-96 h-96 rounded-full opacity-[0.015] blur-3xl animate-pulse-sequence-1"
          style={{
            background: `radial-gradient(circle, ${colors.purple}, transparent)`,
            left: `${goldenPositions.primary.x}%`,
            top: `${goldenPositions.primary.y}%`,
            transform: 'translate(-50%, -50%)',
            animationDuration: `${PHI * 3}s`
          }}
        />
        
        {/* Orange orb */}
        <div 
          className="absolute w-80 h-80 rounded-full opacity-[0.02] blur-3xl animate-pulse-sequence-2"
          style={{
            background: `radial-gradient(circle, ${colors.orange}, transparent)`,
            left: `${goldenPositions.secondary.x}%`,
            top: `${goldenPositions.secondary.y}%`,
            transform: 'translate(-50%, -50%)',
            animationDuration: `${PHI * 2.5}s`
          }}
        />
        
        {/* Green orb */}
        <div 
          className="absolute w-72 h-72 rounded-full opacity-[0.025] blur-3xl animate-pulse-sequence-3"
          style={{
            background: `radial-gradient(circle, ${colors.green}, transparent)`,
            left: `${goldenPositions.tertiary.x}%`,
            top: `${goldenPositions.tertiary.y}%`,
            transform: 'translate(-50%, -50%)',
            animationDuration: `${PHI * 2}s`
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-20 animate-float"
            style={{
              backgroundColor: Object.values(colors)[i % 3],
              left: `${(i * PHI * 10) % 100}%`,
              top: `${(i * PHI * 15) % 100}%`,
              animationDelay: `${i * PHI}s`,
              animationDuration: `${PHI * 8}s`
            }}
          />
        ))}
      </div>

      {/* Subtle mesh gradient overlay */}
      <div 
        className="absolute inset-0 opacity-[0.01] mix-blend-soft-light transition-opacity duration-[8000ms]"
        style={{
          background: `
            conic-gradient(
              from ${animationPhase * 120}deg at 50% 50%,
              ${colors.purple}, 
              ${colors.orange}, 
              ${colors.green}, 
              ${colors.purple}
            )
          `
        }}
      />

      {/* Golden ratio spiral overlay (very subtle) */}
      <div 
        className="absolute inset-0 opacity-[0.005]"
        style={{
          background: `
            radial-gradient(
              ellipse ${PHI * 50}% ${50 / PHI}% at 50% 50%,
              ${colors.purple} 0%,
              transparent 20%,
              ${colors.orange} 40%,
              transparent 60%,
              ${colors.green} 80%,
              transparent 100%
            )
          `,
          transform: `rotate(${animationPhase * PHI * 30}deg)`
        }}
      />
    </div>
  );
}