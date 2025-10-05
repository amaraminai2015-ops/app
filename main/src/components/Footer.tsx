import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Twitter, Linkedin, MessageSquare, AtSign, Gamepad2, Rocket, Phone } from "lucide-react";

const footerSections = [
  {
    title: "Quick Links",
    links: [
      { name: "About", href: "#about" },
      { name: "Press", href: "#press" },
      { name: "Contact", href: "#contact" },
      { name: "Affiliate", href: "#affiliate" },
      { name: "People", href: "#people" },
    ]
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
    ]
  }
];

export function Footer() {
  return (
    <footer className="relative bg-white/95 backdrop-blur-xl border-t border-white/20 overflow-hidden">
      {/* Innovative Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Primary Flowing Gradients */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-1/4 left-1/4 w-96 h-96 animate-fluid-flow"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(168, 63, 255, 0.04) 0%, 
                rgba(168, 63, 255, 0.02) 30%, 
                transparent 70%)`,
              filter: 'blur(40px)',
            }}
          />
          
          <div 
            className="absolute top-1/3 right-1/4 w-80 h-80 animate-fluid-flow-reverse"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(249, 115, 22, 0.05) 0%, 
                rgba(249, 115, 22, 0.03) 25%, 
                transparent 60%)`,
              filter: 'blur(35px)',
            }}
          />
          
          <div 
            className="absolute bottom-1/4 left-1/3 w-72 h-72 animate-morphing-blob"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(16, 185, 129, 0.04) 0%, 
                rgba(16, 185, 129, 0.02) 30%, 
                transparent 60%)`,
              filter: 'blur(30px)',
            }}
          />
        </div>

        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.01]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 63, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 63, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Company Information Section */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl tracking-tight text-foreground">Vercaa L.L.C-FZ</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Registered and based in</p>
              <p className="font-medium text-foreground">Meydan Freezone, Dubai, UAE</p>
              <div className="space-y-1 mt-4">
                <p><span className="font-medium">License:</span> 2311847.01</p>
                <p><span className="font-medium">TRN:</span> 100052837000003</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#a83fff]" />
              <a href="tel:+447400701013">
                <Badge variant="outline" className="font-bold text-foreground border-[#a83fff]/30 hover:bg-[#a83fff]/5 transition-colors cursor-pointer">
                  +44 740 070 1013
                </Badge>
              </a>
            </div>
          </div>
          
          {/* Navigation Links */}
          <div className="lg:col-span-4 grid md:grid-cols-2 gap-8">
            {footerSections.map((section, index) => (
              <div key={index}>
                <ul className="space-y-2" style={{ paddingTop: 'calc(1.25rem + 1.5rem + 0.5rem)' }}>
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground transition-all duration-200 text-sm relative group"
                      >
                        <span className="relative z-10">{link.name}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#a83fff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md -mx-1 -my-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Revolutionary Newsletter Section */}
          <div className="lg:col-span-4">
            <div className="relative">
              {/* Black themed newsletter with innovative outline */}
              <div className="relative rounded-2xl p-6 space-y-4 border border-border">
                {/* Content */}
                <div className="relative z-10 space-y-4">
                  {/* Header with Revolutionary Icon */}
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-black rounded-lg">
                      <Rocket className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Join the Revolution</h4>
                      <p className="text-xs text-muted-foreground">Be part of the innovative hosting movement</p>
                    </div>
                  </div>

                  {/* Newsletter Form - Inline */}
                  <div className="flex gap-2">
                    <Input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-[#a83fff]/50 focus:ring-[#a83fff]/20"
                    />
                    <Button 
                      className="bg-black hover:bg-black/90 text-white border-0 px-6"
                    >
                      Join
                    </Button>
                  </div>

                  {/* Trust Indicator */}
                  <div className="flex items-center justify-center text-xs text-muted-foreground pt-2 border-t border-border">
                    <span>🔒 No spam, ever. Revolutionary updates only.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="my-8 bg-gradient-to-r from-transparent via-border to-transparent" />
        
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <p className="text-sm text-muted-foreground">
              © 2025 Vercaa L.L.C-FZ. All rights reserved.
            </p>
          </div>
          
          {/* Social Media Icons */}
          <div className="flex items-center space-x-3">
            {[
              { 
                icon: Twitter, 
                href: "#twitter", 
                color: "#1DA1F2",
                label: "Twitter"
              },
              { 
                icon: Linkedin, 
                href: "#linkedin", 
                color: "#0077B5",
                label: "LinkedIn"
              },
              { 
                icon: AtSign, 
                href: "#bluesky", 
                color: "#00A8E8",
                label: "Bluesky"
              },
              { 
                icon: MessageSquare, 
                href: "#mastodon", 
                color: "#6364FF",
                label: "Mastodon"
              },
              { 
                icon: Gamepad2, 
                href: "#discord", 
                color: "#5865F2",
                label: "Discord"
              }
            ].map((social, index) => (
              <a 
                key={social.label}
                href={social.href} 
                className="group relative p-2 text-muted-foreground hover:text-foreground transition-all duration-200 rounded-lg"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-200 rounded-lg"
                  style={{ backgroundColor: social.color }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}