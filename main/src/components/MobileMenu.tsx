import { Button } from "./ui/button";
import { MessageCircle, Phone, LogIn, ShoppingCart } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  cartItemCount: number;
}

export function MobileMenu({ isOpen, onClose, cartItemCount }: MobileMenuProps) {
  return (
    <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-in-out ${
      isOpen 
        ? 'opacity-100 visible' 
        : 'opacity-0 invisible'
    }`}>
      {/* Menu Content - Full Screen White Background */}
      <div 
        className={`absolute top-0 left-0 w-full h-full bg-white transform transition-all duration-500 ease-in-out ${
          isOpen 
            ? 'translate-y-0 opacity-100' 
            : '-translate-y-full opacity-0'
        }`}
        onClick={(e) => {
          // Only close if clicking on the background, not on menu items
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div className="flex flex-col h-full">
          {/* Header Space */}
          <div className="h-16 bg-white"></div>
          
          {/* Menu Content */}
          <div className="flex-1 px-6 py-8 flex flex-col">
            {/* Logo Section */}
            <div className="flex justify-center mb-12">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <div 
                    className="w-3 h-3 rounded-full animate-pulse-sequence-1" 
                    style={{ backgroundColor: '#a83fff' }}
                  ></div>
                  <div 
                    className="w-3 h-3 rounded-full bg-orange-500 animate-pulse-sequence-2"
                  ></div>
                  <div 
                    className="w-3 h-3 rounded-full bg-green-500 animate-pulse-sequence-3"
                  ></div>
                </div>
                <span className="text-2xl font-bold tracking-tight">Vercaa</span>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-6 mb-12">
              <a 
                href="#web-hosting" 
                className="flex items-center justify-center w-full py-4 px-6 text-lg font-medium text-foreground hover:text-[#a83fff] hover:bg-[#a83fff]/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-[#a83fff]/20"
                onClick={onClose}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#a83fff' }}></div>
                  Hosting
                </div>
              </a>
              
              <a 
                href="#domains" 
                className="flex items-center justify-center w-full py-4 px-6 text-lg font-medium text-foreground hover:text-[#f59e0b] hover:bg-[#f59e0b]/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-[#f59e0b]/20"
                onClick={onClose}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  Domains
                </div>
              </a>
              
              <a 
                href="#security" 
                className="flex items-center justify-center w-full py-4 px-6 text-lg font-medium text-foreground hover:text-[#10b981] hover:bg-[#10b981]/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-[#10b981]/20"
                onClick={onClose}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  Security
                </div>
              </a>
              
              <a 
                href="#support" 
                className="flex items-center justify-center w-full py-4 px-6 text-lg font-medium text-foreground hover:text-[#663399] hover:bg-[#663399]/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-[#663399]/20"
                onClick={onClose}
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  Support
                </div>
              </a>
            </nav>

            {/* Login Button */}
            <div className="mt-auto">
              <Button 
                className="w-full py-4 text-lg font-medium bg-[#a83fff] hover:bg-[#663399] text-white rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#a83fff]/25"
                onClick={onClose}
              >
                <LogIn className="w-5 h-5 mr-3" />
                Login
              </Button>
            </div>

            {/* Additional Mobile Actions */}
            <div className="mt-6 flex justify-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                className="text-sm px-4 py-2 border-[#663399]/20 text-[#663399] hover:bg-[#663399]/5"
                onClick={onClose}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({cartItemCount})
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="text-sm px-4 py-2 border-[#663399]/20 text-[#663399] hover:bg-[#663399]/5"
                onClick={onClose}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}