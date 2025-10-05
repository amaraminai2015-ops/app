import { useState } from "react";
import { Shield, Database, Mail, Lock, Eye, Monitor, Globe } from "lucide-react";

const securityServices = [
  { name: "Cloud Backup", icon: Database },
  { name: "Professional Email", icon: Mail },
  { name: "Email Security", icon: Shield },
  { name: "SSL Certificate", icon: Lock },
  { name: "Website Security", icon: Eye },
  { name: "Website Monitoring", icon: Monitor },
  { name: "Virtual Private Network", icon: Globe }
];

interface SecurityDropdownProps {
  isVisible: boolean;
}

export function SecurityDropdown({ isVisible }: SecurityDropdownProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return (
    <div className={`absolute top-full left-0 mt-2 transition-all duration-300 ${
      isVisible 
        ? 'opacity-100 visible translate-y-0' 
        : 'opacity-0 invisible translate-y-2'
    }`}>
      <div className="w-72 bg-white/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden">
        
        {/* Services List */}
        <div className="p-2">
          {securityServices.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            return (
              <a
                key={index}
                href="#security"
                className="group relative flex items-center gap-3 p-3 rounded-lg transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  backgroundColor: isHovered ? '#10b98108' : 'transparent',
                  transform: isHovered ? 'translateX(2px)' : 'translateX(0)'
                }}
              >
                {/* Subtle left border indicator */}
                <div 
                  className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: '#10b981',
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered ? 'scaleY(1)' : 'scaleY(0)'
                  }}
                />
                
                {/* Clean icon container */}
                <div 
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200" 
                  style={{ 
                    backgroundColor: isHovered ? '#10b98118' : '#71718210'
                  }}
                >
                  <Icon 
                    className="w-4 h-4 transition-all duration-200" 
                    style={{ 
                      color: isHovered ? '#10b981' : '#717182',
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)'
                    }} 
                  />
                </div>
                
                {/* Clean text with subtle enhancement */}
                <span 
                  className="text-sm transition-all duration-200 flex-1"
                  style={{
                    color: isHovered ? '#10b981' : '#717182',
                    fontWeight: isHovered ? 500 : 400
                  }}
                >
                  {service.name}
                </span>
                
                {/* Minimal hover indicator */}
                <div 
                  className="w-1 h-1 rounded-full transition-all duration-200"
                  style={{ 
                    backgroundColor: '#10b981',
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
      <div className="absolute -top-2 left-6">
        <div className="w-4 h-4 bg-white/95 border-l border-t border-white/20 rotate-45"></div>
      </div>
    </div>
  );
}