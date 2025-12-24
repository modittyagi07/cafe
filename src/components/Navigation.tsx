import { Coffee, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  scrolled: boolean;
}

export default function Navigation({ scrolled }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-stone-50/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 group"
          >
            <Coffee className={`w-6 h-6 transition-colors ${scrolled ? 'text-amber-700' : 'text-stone-50'}`} />
            <span className={`font-serif text-xl font-semibold transition-colors ${scrolled ? 'text-stone-900' : 'text-stone-50'}`}>
              Haven Café
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {['About', 'Menu', 'Visit'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-amber-700 ${
                  scrolled ? 'text-stone-700' : 'text-stone-50'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('location')}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                scrolled
                  ? 'bg-amber-700 text-stone-50 hover:bg-amber-800'
                  : 'bg-stone-50 text-stone-900 hover:bg-stone-100'
              }`}
            >
              Get Directions
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${scrolled ? 'text-stone-900' : 'text-stone-50'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${scrolled ? 'text-stone-900' : 'text-stone-50'}`} />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-stone-50 rounded-lg shadow-lg">
            {['About', 'Menu', 'Visit', 'Location'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-4 py-3 text-stone-700 hover:bg-stone-100 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
