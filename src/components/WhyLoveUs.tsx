import { Award, Leaf, Wifi, Users } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Specialty Coffee',
    description: 'Ethically sourced beans from top roasters, expertly prepared by trained baristas',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'Locally sourced produce and homemade recipes crafted daily in our kitchen',
  },
  {
    icon: Wifi,
    title: 'Work-Friendly Space',
    description: 'Fast WiFi, plenty of outlets, and comfortable seating for remote workers',
  },
  {
    icon: Users,
    title: 'Community Hub',
    description: 'Welcoming atmosphere where locals gather, connect, and feel at home',
  },
];

export default function WhyLoveUs() {
  return (
    <section className="py-24 px-6 bg-stone-900 text-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Why People Love Us
          </h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto">
            More than just great coffee – we're committed to creating experiences worth returning for
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-6 rounded-xl hover:bg-stone-800/50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-700/20 rounded-full">
                <feature.icon className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-serif text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="text-stone-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
