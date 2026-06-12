import React from 'react';
import { Flame, Beer, Coffee, ShoppingBag, MapPin, Bone } from 'lucide-react';

interface NavigationProps {
  selectedHour: number;
  selectedDay: number;
  cartCount: number;
  onNavigate: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  selectedHour,
  selectedDay,
  cartCount,
  onNavigate,
}) => {
  // Determine simple status context
  const isCafeOpen = selectedHour >= 8 && selectedHour < 16;
  const isBarOpen = (() => {
    if (selectedDay === 3) return selectedHour >= 12 && selectedHour < 21;
    if (selectedDay === 4 || selectedDay === 5) return selectedHour >= 12 && selectedHour < 23;
    if (selectedDay === 6) return selectedHour >= 12 && selectedHour < 22;
    if (selectedDay === 0) return selectedHour >= 12 && selectedHour < 20;
    return false;
  })();

  const isDogExtendedActive = (selectedDay === 4 || selectedDay === 5) && selectedHour >= 17 && selectedHour < 23;

  return (
    <header className="sticky top-0 z-50 bg-[#120907]/95 backdrop-blur-md border-b border-[#3E2922]" id="global-navigation-header">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Brand visual logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo-button"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4A373] to-[#BC8E5C] text-[#120907] flex items-center justify-center shadow-md shadow-[#D4A373]/10 hover:rotate-12 transition-transform">
            <Flame className="w-5 h-5 text-[#120907] fill-[#120907]/10" />
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-[#D4A373] font-bold">EST. 1903 • SALFORD</span>
            <div className="flex items-center gap-1 leading-none mt-0.5">
              <span className="font-serif text-lg font-bold text-[#FBF7F4] tracking-tight group-hover:text-[#D4A373] transition-colors">The Old Fire Station</span>
            </div>
          </div>
        </div>

        {/* Center menu categories scroll */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.15em] uppercase text-[#FBF7F4]/85">
          <button 
            onClick={() => onNavigate('bakery-section')} 
            className="hover:text-[#D4A373] cursor-pointer pb-0.5 transition-all relative group"
          >
            <span>The Bakery</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4A373] group-hover:w-full transition-all duration-300" />
          </button>
          <button 
            onClick={() => onNavigate('brewery-section')} 
            className="hover:text-[#D4A373] cursor-pointer pb-0.5 transition-all relative group"
          >
            <span>Lark Hill Brewery</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4A373] group-hover:w-full transition-all duration-300" />
          </button>
          <button 
            onClick={() => onNavigate('cafe-section')} 
            className="hover:text-[#D4A373] cursor-pointer pb-0.5 transition-all relative group"
          >
            <span>The Kitchen</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4A373] group-hover:w-full transition-all duration-300" />
          </button>
          <button 
            onClick={() => onNavigate('order-simulator-section')} 
            className="hover:text-[#D4A373] cursor-pointer pb-0.5 transition-all text-[#D4A373] font-bold relative group"
          >
            <span>Pre-Order & Pups 🐕</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4A373] group-hover:w-full transition-all duration-300" />
          </button>
        </nav>

        {/* Right side: Cart indicators and Dog state tag */}
        <div className="flex items-center gap-3">
          
          {/* Quick status bullet */}
          <div className="hidden lg:flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider border border-[#D4A373]/30 bg-[#221512] text-[#FBF7F4] px-3.5 py-1.5 rounded-full">
            <span className={`w-2 h-2 rounded-full ${isCafeOpen || isBarOpen ? 'bg-[#D4A373] animate-pulse' : 'bg-red-400'}`} />
            <span className="text-[#FBF7F4]/90 text-[9px] tracking-wide">
              {isCafeOpen ? 'Cafe Open' : isBarOpen ? 'Taproom Pouring' : 'Bakehouse closed'}
            </span>
            {isDogExtendedActive && (
              <span className="pl-2 ml-1 text-[#D4A373] border-l border-[#3E2922] flex items-center gap-0.5 font-semibold">
                <Bone className="w-3 h-3" /> Dog active!
              </span>
            )}
          </div>

          {/* Checkout/bag count trigger */}
          <button
            onClick={() => onNavigate('order-simulator-section')}
            className="relative p-2.5 bg-[#221512] hover:bg-[#D4A373] hover:text-[#120907] border border-[#D4A373]/30 text-[#FBF7F4] rounded-full transition-all flex items-center justify-center cursor-pointer shadow-md"
            id="nav-cart-btn"
          >
            <ShoppingBag className="w-4 h-4 cursor-pointer" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D4A373] text-[#120907] border border-[#120907] text-[10px] font-black flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
};
