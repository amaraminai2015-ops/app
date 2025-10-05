import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Shield, 
  Activity, 
  Brain, 
  Layers3
} from "lucide-react";

interface BrandFeaturesSectionProps {
  totalRAM: number;
}

export function BrandFeaturesSection({ totalRAM }: BrandFeaturesSectionProps) {
  // Brand name hover state
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  // Feature hover state for synchronized highlighting
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  const getLetterColor = (letterIndex: number) => {
    // Check both hoveredWord and hoveredFeature for synchronized highlighting
    const activeHover = hoveredWord || hoveredFeature;
    switch (activeHover) {
      case 'cloud':
      case 'unlimited-ram':
        // c (index 3)
        return letterIndex === 3 ? '#a83fff' : '#030213';
      case 'verified':
        // V, e, r (indices 0, 1, 2)
        return letterIndex <= 2 ? '#a83fff' : '#030213';
      case 'address':
      case 'ai-optimization':
        // first a (index 4)
        return letterIndex === 4 ? '#f97316' : '#030213';
      case 'armour':
      case 'security-suite':
        // last a (index 5)
        return letterIndex === 5 ? '#22c55e' : '#030213';
      default:
        return '#030213';
    }
  };

  // Helper function to handle synchronized hover
  const handleDefinitionHover = (wordType: string, featureType: string) => {
    setHoveredWord(wordType);
    setHoveredFeature(featureType);
  };

  const handleDefinitionLeave = () => {
    setHoveredWord(null);
    setHoveredFeature(null);
  };

  const handleFeatureHover = (featureType: string, wordType: string) => {
    setHoveredFeature(featureType);
    setHoveredWord(wordType);
  };

  const handleFeatureLeave = () => {
    setHoveredFeature(null);
    setHoveredWord(null);
  };

  const vercaaLetters = ['V', 'e', 'r', 'c', 'a', 'a'];

  const features = [
    {
      title: "Unlimited RAM Scaling",
      description: "No RAM limits on Cloud Hosting. Instantly scale your memory from gigabytes to terabytes based on demand with zero downtime.",
      icon: Layers3,
      category: "Scalability",
      metrics: "Unlimited",
      gradient: "from-[#a83fff]/20 to-[#a83fff]/30", 
      iconGradient: "from-[#a83fff] to-[#a83fff]",
      glow: "purple",
      featureId: "unlimited-ram",
      wordId: "cloud"
    },
    {
      title: "AI-Powered Optimization",
      description: "Intelligent performance optimization powered by machine learning algorithms that automatically tune your server configuration for peak performance.",
      icon: Brain,
      category: "Innovation",
      metrics: "40% faster",
      gradient: "from-orange-500/20 to-orange-600/20",
      iconGradient: "from-orange-500 to-orange-600",
      glow: "orange",
      featureId: "ai-optimization",
      wordId: "address"
    },
    {
      title: "Zero-Trust Security",
      description: "Enterprise-grade security with AI-powered threat detection, end-to-end encryption, and compliance automation.",
      icon: Shield,
      category: "Security",
      metrics: "99.99%",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconGradient: "from-green-500 to-emerald-500", 
      glow: "green",
      featureId: "security-suite",
      wordId: "armour"
    }
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-6 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-[#a83fff]/5 to-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-gradient-to-br from-orange-500/5 to-green-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-gradient-to-br from-green-500/5 to-[#a83fff]/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Brand Name Section - Redesigned for Integration */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="relative inline-block w-full max-w-full">
            <div 
              className="relative flex items-baseline gap-4 w-full text-center justify-center select-none flex-wrap mb-6"
              style={{ 
                fontFamily: 'Times, "Times New Roman", Georgia, serif'
              }}
            >
              {/* Brand Name: Vercaa - Larger and More Prominent */}
              <div 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight"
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
            </div>

            {/* Definition - Redesigned for Better Integration */}
            <div 
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-[rgba(0,0,0,0.8)] leading-relaxed max-w-4xl mx-auto"
              style={{ 
                fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
              }}
            >
              <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
                <span className="text-muted-foreground">/vɜːr-kɑː/</span>
                <span className="text-muted-foreground">•</span>
                <span>the</span>
                <span
                  className="cursor-pointer hover:text-[#a83fff] transition-colors duration-200 font-medium"
                  onMouseEnter={() => setHoveredWord('verified')}
                  onMouseLeave={() => setHoveredWord(null)}
                >
                  <span className="font-semibold">Ver</span>acity of
                </span>
                <span
                  className={`cursor-pointer transition-colors duration-200 font-medium ${
                    hoveredWord === 'cloud' || hoveredFeature === 'unlimited-ram' 
                      ? 'text-[#a83fff]' 
                      : 'hover:text-[#a83fff]'
                  }`}
                  onMouseEnter={() => handleDefinitionHover('cloud', 'unlimited-ram')}
                  onMouseLeave={handleDefinitionLeave}
                >
                  <span className="font-semibold">c</span>loud,
                </span>
                <span
                  className={`cursor-pointer transition-colors duration-200 font-medium ${
                    hoveredWord === 'address' || hoveredFeature === 'ai-optimization'
                      ? 'text-orange-500'
                      : 'hover:text-orange-500'
                  }`}
                  onMouseEnter={() => handleDefinitionHover('address', 'ai-optimization')}
                  onMouseLeave={handleDefinitionLeave}
                >
                  <span className="font-semibold">a</span>ddress,
                </span>
                <span>& </span>
                <span
                  className={`cursor-pointer transition-colors duration-200 font-medium ${
                    hoveredWord === 'armour' || hoveredFeature === 'security-suite'
                      ? 'text-green-500'
                      : 'hover:text-green-500'
                  }`}
                  onMouseEnter={() => handleDefinitionHover('armour', 'security-suite')}
                  onMouseLeave={handleDefinitionLeave}
                >
                  <span className="font-semibold">a</span>rmour
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section - Restored Square Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isFeatureHovered = hoveredFeature === feature.featureId || hoveredWord === feature.wordId;
            return (
              <Card 
                key={index} 
                className={`group p-8 border-0 shadow-sm bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-sm transition-all duration-500 relative overflow-hidden cursor-pointer ${
                  isFeatureHovered 
                    ? 'shadow-xl scale-[1.02]' 
                    : 'hover:shadow-xl hover:scale-[1.02]'
                }`}
                onMouseEnter={() => handleFeatureHover(feature.featureId, feature.wordId)}
                onMouseLeave={handleFeatureLeave}
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} transition-opacity duration-500 ${
                  isFeatureHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}></div>
                
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} blur-xl transition-opacity duration-500 scale-150 ${
                  isFeatureHovered ? 'opacity-20' : 'opacity-0 group-hover:opacity-20'
                }`}></div>
                
                <div className="relative space-y-6">
                  {/* Header with Icon and Category */}
                  <div className="flex items-start justify-between">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center transition-transform duration-300 border border-white/20 ${
                      isFeatureHovered ? 'scale-110' : 'group-hover:scale-110'
                    }`}>
                      <Icon className={`w-7 h-7 bg-gradient-to-r ${feature.iconGradient} bg-clip-text text-transparent`} />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-muted/50 backdrop-blur-sm">
                      {feature.category}
                    </Badge>
                  </div>

                  {/* Title and Metrics */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-xl font-medium transition-colors ${
                        isFeatureHovered ? 'text-primary' : 'group-hover:text-primary'
                      }`}>
                        {feature.title}
                      </h3>
                      <div className={`text-sm font-medium px-2 py-1 rounded-lg bg-gradient-to-r ${feature.gradient} text-foreground`}>
                        {feature.metrics}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>

                  {/* Performance Indicator */}
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex-1 h-2 bg-muted/50 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${feature.iconGradient} rounded-full w-full transform origin-left transition-transform duration-1000 delay-200 ${
                        isFeatureHovered ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}></div>
                    </div>
                    <Activity className={`w-4 h-4 text-muted-foreground transition-colors ${
                      isFeatureHovered ? 'text-primary' : 'group-hover:text-primary'
                    }`} />
                  </div>

                  {/* Tech Stack Indicators */}
                  <div className={`flex gap-1 transition-opacity duration-300 delay-100 ${
                    isFeatureHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-1 h-8 bg-gradient-to-t ${feature.iconGradient} rounded-full opacity-60 animate-pulse`}
                        style={{ animationDelay: `${i * 100}ms` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>


      </div>
    </section>
  );
}