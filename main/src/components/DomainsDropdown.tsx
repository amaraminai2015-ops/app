import { useState } from "react";
import { Globe, RefreshCw, DollarSign, Zap, Settings, Headphones, Search } from "lucide-react";

const domainServices = [
  { name: "Register Domain", icon: Globe },
  { name: "Transfer Domain", icon: RefreshCw },
  { name: "Lowest Prices", icon: DollarSign },
  { name: "Instant Registration", icon: Zap },
  { name: "Domain Management", icon: Settings },
  { name: "24/7 Support", icon: Headphones },
  { name: "Search by AI", icon: Search }
];

interface DomainsDropdownProps {
  isVisible: boolean;
}

export function DomainsDropdown({ isVisible }: DomainsDropdownProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return (
    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 transition-all duration-300 ${
      isVisible 
        ? 'opacity-100 visible translate-y-0' 
        : 'opacity-0 invisible translate-y-2'
    }`}>
      <div className="w-72 bg-white/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden">
        
        {/* Services List */}
        <div className="p-2">
          {domainServices.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            return (
              <a
                key={index}
                href="#domains"
                className="group relative flex items-center gap-3 p-3 rounded-lg transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  backgroundColor: isHovered ? '#f9731608' : 'transparent',
                  transform: isHovered ? 'translateX(2px)' : 'translateX(0)'
                }}
              >
                {/* Subtle left border indicator */}
                <div 
                  className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: '#f97316',
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered ? 'scaleY(1)' : 'scaleY(0)'
                  }}
                />
                
                {/* Clean icon container */}
                <div 
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200" 
                  style={{ 
                    backgroundColor: isHovered ? '#f9731618' : '#71718210'
                  }}
                >
                  <Icon 
                    className="w-4 h-4 transition-all duration-200" 
                    style={{ 
                      color: isHovered ? '#f97316' : '#717182',
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)'
                    }} 
                  />
                </div>
                
                {/* Clean text with subtle enhancement */}
                <span 
                  className="text-sm transition-all duration-200 flex-1"
                  style={{
                    color: isHovered ? '#f97316' : '#717182',
                    fontWeight: isHovered ? 500 : 400
                  }}
                >
                  {service.name}
                </span>
                
                {/* Minimal hover indicator */}
                <div 
                  className="w-1 h-1 rounded-full transition-all duration-200"
                  style={{ 
                    backgroundColor: '#f97316',
                    opacity: isHovered ? 0.6 : 0,
                    transform: isHovered ? 'scale(1)' : 'scale(0.8)'
                  }}
                />
              </a>
            );
          })}
        </div>
      </div>
      
      {/* Dropdown Arrow */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2">
        <div className="w-4 h-4 bg-white/95 border-l border-t border-white/20 rotate-45"></div>
      </div>
    </div>
  );
}