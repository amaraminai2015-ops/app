import { useState } from "react";
import { Server, Cloud, Globe, Settings, Gauge, Shield, Zap } from "lucide-react";

const hostingServices = [
  { name: "Event Hosting", icon: Zap },
  { name: "Shared Hosting", icon: Server },
  { name: "Cloud Hosting", icon: Cloud },
  { name: "WordPress Hosting", icon: Globe },
  { name: "Managed WordPress Hosting", icon: Settings },
  { name: "Scalable RAM", icon: Gauge },
  { name: "99.99% Uptime", icon: Shield }
];

interface HostingDropdownProps {
  isVisible: boolean;
}

export function HostingDropdown({ isVisible }: HostingDropdownProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return (
    <div className={`absolute top-full right-0 mt-2 transition-all duration-300 ${
      isVisible 
        ? 'opacity-100 visible translate-y-0' 
        : 'opacity-0 invisible translate-y-2'
    }`}>
      <div className="w-72 bg-white/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden">
        
        {/* Services List */}
        <div className="p-2">
          {hostingServices.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            return (
              <a
                key={index}
                href="#hosting"
                className="group relative flex items-center gap-3 p-3 rounded-lg transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  backgroundColor: isHovered ? '#a83fff08' : 'transparent',
                  transform: isHovered ? 'translateX(2px)' : 'translateX(0)'
                }}
              >
                {/* Subtle left border indicator */}
                <div 
                  className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: '#a83fff',
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered ? 'scaleY(1)' : 'scaleY(0)'
                  }}
                />
                
                {/* Clean icon container */}
                <div 
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200" 
                  style={{ 
                    backgroundColor: isHovered ? '#a83fff18' : '#71718210'
                  }}
                >
                  <Icon 
                    className="w-4 h-4 transition-all duration-200" 
                    style={{ 
                      color: isHovered ? '#a83fff' : '#717182',
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)'
                    }} 
                  />
                </div>
                
                {/* Clean text with subtle enhancement */}
                <span 
                  className="text-sm transition-all duration-200 flex-1"
                  style={{
                    color: isHovered ? '#a83fff' : '#717182',
                    fontWeight: isHovered ? 500 : 400
                  }}
                >
                  {service.name}
                </span>
                
                {/* Minimal hover indicator */}
                <div 
                  className="w-1 h-1 rounded-full transition-all duration-200"
                  style={{ 
                    backgroundColor: '#a83fff',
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
      <div className="absolute -top-2 right-6">
        <div className="w-4 h-4 bg-white/95 border-l border-t border-white/20 rotate-45"></div>
      </div>
    </div>
  );
}