import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/50 to-stone-900/70"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-stone-50 mb-6 animate-fade-in">
          Your Everyday Coffee Spot in Hackney
        </h1>
        <p className="text-xl md:text-2xl text-stone-100 mb-12 font-light">
          Specialty coffee, fresh food & a calm place to unwind.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('menu')}
            className="px-8 py-4 bg-amber-700 text-stone-50 rounded-full font-medium hover:bg-amber-800 transition-all transform hover:scale-105 flex items-center justify-center gap-2 group"
          >
            View Menu
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className="px-8 py-4 bg-stone-50 text-stone-900 rounded-full font-medium hover:bg-stone-100 transition-all transform hover:scale-105"
          >
            Visit Us
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-stone-50/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-stone-50/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
