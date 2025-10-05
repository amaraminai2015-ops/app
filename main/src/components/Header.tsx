import { useState } from "react";
import { Button } from "./ui/button";
import { MessageCircle, Phone, LogIn, ShoppingCart } from "lucide-react";
import { SecurityDropdown } from "./SecurityDropdown";
import { HostingDropdown } from "./HostingDropdown";
import { DomainsDropdown } from "./DomainsDropdown";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSecurityHovered, setIsSecurityHovered] = useState(false);
  const [isHostingHovered, setIsHostingHovered] = useState(false);
  const [isDomainsHovered, setIsDomainsHovered] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(3); // Example cart count

  const handleCartClick = () => {
    // Handle cart click logic here
    console.log('Cart clicked');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-border/50">
        <div className="w-full px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 h-16 flex items-center justify-between">
          {/* Logo and Company Name */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-[rgba(86,124,115,0)]">
              <div 
                className="w-2.5 h-2.5 rounded-full" 
                style={{ backgroundColor: '#a83fff' }}
              ></div>
              <div 
                className="w-2.5 h-2.5 rounded-full bg-orange-500"
              ></div>
              <div 
                className="w-2.5 h-2.5 rounded-full bg-green-500"
              ></div>
            </div>
            <span className="font-bold text-lg tracking-tight text-[15px]">Vercaa</span>
          </div>
          
          {/* Main Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {/* Hosting Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsHostingHovered(true)}
              onMouseLeave={() => setIsHostingHovered(false)}
            >
              <a 
                href="#web-hosting" 
                className="text-foreground hover:text-[#663399] transition-colors font-normal flex items-center gap-2"
              >
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#a83fff' }}></div>
                Hosting
              </a>
              
              <HostingDropdown isVisible={isHostingHovered} />
            </div>
            
            {/* Domains Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDomainsHovered(true)}
              onMouseLeave={() => setIsDomainsHovered(false)}
            >
              <a 
                href="#domains" 
                className="text-foreground hover:text-[#663399] transition-colors font-normal flex items-center gap-2"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
                Domains
              </a>
              
              <DomainsDropdown isVisible={isDomainsHovered} />
            </div>
            
            {/* Security Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsSecurityHovered(true)}
              onMouseLeave={() => setIsSecurityHovered(false)}
            >
              <a 
                href="#security" 
                className="text-foreground hover:text-[#663399] transition-colors font-normal flex items-center gap-2"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                Security
              </a>
              
              <SecurityDropdown isVisible={isSecurityHovered} />
            </div>
          </nav>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Cart Section */}
            <div className="hidden md:flex items-center">
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative text-sm px-3 py-2 hover:bg-[#663399]/5 hover:text-[#663399] transition-all duration-200"
                onClick={handleCartClick}
              >
                <ShoppingCart className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#663399] text-white rounded-full flex items-center justify-center text-xs font-medium animate-pulse">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </div>
                )}
              </Button>
            </div>
            
            {/* Support Section */}
            <div className="hidden md:flex items-center">
              <Button variant="ghost" size="sm" className="relative text-sm px-3 py-2 hover:bg-[#663399]/5 hover:text-[#663399]">
                <div className="relative">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#a83fff] rounded-full animate-pulse"></div>
                </div>
                Support
              </Button>
            </div>
            
            {/* Login Button */}
            <Button size="sm" className="text-sm px-4 py-2 bg-[#a83fff] text-white hover:bg-[#a83fff]/90 border-0">
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
            
            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="lg:hidden hover:bg-[#663399]/5 hover:text-[#663399] relative z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                {/* Innovative Hamburger Animation */}
                <div className="flex flex-col justify-center items-center w-6 h-6">
                  <span className={`bg-current block h-0.5 w-6 rounded-sm transition-all duration-300 ease-out ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
                  }`}></span>
                  <span className={`bg-current block h-0.5 w-6 rounded-sm my-0.5 transition-all duration-300 ease-out ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}></span>
                  <span className={`bg-current block h-0.5 w-6 rounded-sm transition-all duration-300 ease-out ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
                  }`}></span>
                </div>
              </div>
            </Button>
          </div>
        </div>

        <MobileMenu 
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          cartItemCount={cartItemCount}
        />
      </header>
    </>
  );
}