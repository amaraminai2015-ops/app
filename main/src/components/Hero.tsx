import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Shield, 
  Globe, 
  Activity, 
  CheckCircle,
  ArrowRight,
  Cpu,
  Mail,
  HardDrive,
  Calendar,
  Settings,
  Lock,
  Zap,
  Clock
} from "lucide-react";

import { Slider } from "./ui/slider";

import { InteractiveFeaturesPanel } from "./InteractiveFeaturesPanel";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-background">
      {/* Clean, harmonized background that matches header */}

      <div className="w-full px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-20 pb-0 flex-1 relative overflow-hidden">
        
        {/* Innovative Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Primary Fluid Gradient Layer */}
          <div className="absolute inset-0">
            <div 
              className="absolute top-1/4 left-1/4 w-96 h-96 animate-fluid-flow"
              style={{
                background: `radial-gradient(ellipse at center, 
                  rgba(168, 63, 255, 0.12) 0%, 
                  rgba(168, 63, 255, 0.08) 30%, 
                  rgba(249, 115, 22, 0.06) 60%, 
                  transparent 100%)`,
                filter: 'blur(40px)',
              }}
            />
            
            <div 
              className="absolute top-1/3 right-1/4 w-80 h-80 animate-fluid-flow-reverse"
              style={{
                background: `radial-gradient(ellipse at center, 
                  rgba(249, 115, 22, 0.15) 0%, 
                  rgba(249, 115, 22, 0.1) 25%, 
                  rgba(16, 185, 129, 0.08) 50%, 
                  transparent 100%)`,
                filter: 'blur(35px)',
              }}
            />
            
            <div 
              className="absolute bottom-1/4 left-1/3 w-72 h-72 animate-morphing-blob"
              style={{
                background: `radial-gradient(ellipse at center, 
                  rgba(16, 185, 129, 0.12) 0%, 
                  rgba(16, 185, 129, 0.08) 30%, 
                  rgba(168, 63, 255, 0.06) 60%, 
                  transparent 100%)`,
                filter: 'blur(30px)',
              }}
            />
          </div>
          
          {/* Secondary Flowing Elements */}
          <div className="absolute inset-0">
            <div 
              className="absolute top-1/2 left-1/2 w-64 h-64 animate-fluid-drift"
              style={{
                background: `conic-gradient(from 0deg, 
                  rgba(168, 63, 255, 0.08), 
                  rgba(249, 115, 22, 0.08), 
                  rgba(16, 185, 129, 0.08), 
                  rgba(168, 63, 255, 0.08))`,
                filter: 'blur(25px)',
                borderRadius: '50%',
              }}
            />
            
            {/* Subtle Organic Shapes */}
            <div 
              className="absolute top-1/6 right-1/3 w-48 h-48 animate-fluid-flow"
              style={{
                background: `linear-gradient(45deg, 
                  rgba(249, 115, 22, 0.06) 0%, 
                  rgba(168, 63, 255, 0.04) 50%, 
                  transparent 100%)`,
                filter: 'blur(20px)',
                transform: 'rotate(45deg)',
                borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%',
              }}
            />
            
            <div 
              className="absolute bottom-1/3 right-1/4 w-56 h-56 animate-morphing-blob"
              style={{
                background: `linear-gradient(135deg, 
                  rgba(16, 185, 129, 0.08) 0%, 
                  rgba(249, 115, 22, 0.05) 50%, 
                  transparent 100%)`,
                filter: 'blur(28px)',
                borderRadius: '50% 60% 30% 60%/60% 40% 60% 30%',
              }}
            />
          </div>
          
          {/* Tertiary Ambient Light Layer */}
          <div className="absolute inset-0">
            <div 
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background: `radial-gradient(ellipse 100% 100% at 25% 25%, 
                  rgba(168, 63, 255, 0.02) 0%, 
                  transparent 50%), 
                radial-gradient(ellipse 80% 80% at 75% 40%, 
                  rgba(249, 115, 22, 0.025) 0%, 
                  transparent 50%), 
                radial-gradient(ellipse 120% 120% at 50% 80%, 
                  rgba(16, 185, 129, 0.02) 0%, 
                  transparent 50%)`,
              }}
            />
          </div>
          
          {/* Ultra-Subtle Mesh Overlay for Depth */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(168, 63, 255, 0.3) 0%, transparent 50%), 
                               radial-gradient(circle at 75% 75%, rgba(249, 115, 22, 0.3) 0%, transparent 50%), 
                               radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)`,
              backgroundSize: '400px 400px, 300px 300px, 500px 500px',
              backgroundPosition: '0 0, 100px 100px, 200px 50px',
              filter: 'blur(1px)',
            }}
          />
        </div>

        {/* Focal Value Proposition - First Thing to See */}
        <div className="text-center mb-12 lg:mb-16 pt-8 relative z-10">
          <div className="relative">
            {/* Enhanced text with better contrast for readability */}
            <p className="lg:text-3xl xl:text-4xl font-bold text-[rgba(41,41,41,1)] leading-tight max-w-4xl mx-auto text-center tracking-tight relative text-[20px]">
              <span className="relative z-10 text-[24px]">
                The Cloud Reimagined — Crafted with Passion, Driven by Innovation, 
              </span>
              <br className="hidden sm:block" />
              <span className="text-[#a83fff] font-bold relative z-10 mt-2 inline-block">
                Designed to be Different.
              </span>
            </p>
            {/* Subtle underline accent */}

          </div>
        </div>

        {/* Interactive Features Panel (Dashboard) */}
        <div className="mb-0 relative z-10">
          <InteractiveFeaturesPanel />
        </div>
      </div>
    </section>
  );
}