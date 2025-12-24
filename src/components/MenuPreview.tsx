import { Coffee, Croissant, UtensilsCrossed, Cookie } from 'lucide-react';

const menuCategories = [
  {
    icon: Coffee,
    title: 'Specialty Coffee',
    description: 'Ethically sourced beans, expertly roasted. From smooth espresso to creamy flat whites.',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: UtensilsCrossed,
    title: 'All-Day Breakfast',
    description: 'Hearty classics and healthy options. Avocado toast, shakshuka, and seasonal specials.',
    image: 'https://images.pexels.com/photos/1209029/pexels-photo-1209029.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Croissant,
    title: 'Fresh Brunch',
    description: 'Weekend favorites that bring people together. Pancakes, benedicts, and seasonal bowls.',
    image: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Cookie,
    title: 'House Bakery',
    description: 'Baked fresh daily. Croissants, muffins, cookies, and rotating seasonal treats.',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function MenuPreview() {
  return (
    <section id="menu" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            What We Serve
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            From morning coffee to afternoon treats, everything is made with care and quality ingredients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {menuCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-stone-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <category.icon className="w-8 h-8 text-stone-50" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-stone-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-4 bg-stone-900 text-stone-50 rounded-full font-medium hover:bg-stone-800 transition-all transform hover:scale-105">
            See Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
