import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Mitchell',
    rating: 5,
    text: 'Absolutely love this place! The coffee is exceptional and the staff are so welcoming. My go-to spot for remote work.',
    date: '2 weeks ago',
  },
  {
    name: 'James Chen',
    rating: 5,
    text: 'Best brunch in Hackney, hands down. The avocado toast is incredible and the atmosphere is perfect for weekend mornings.',
    date: '1 month ago',
  },
  {
    name: 'Emma Thompson',
    rating: 5,
    text: 'A true gem in the neighborhood. Great coffee, delicious pastries, and a cozy vibe. The team here really care about quality.',
    date: '3 weeks ago',
  },
  {
    name: 'Marcus Johnson',
    rating: 5,
    text: "My local cafe and I couldn't be happier. Consistent quality, friendly faces, and always a great cup of coffee. Highly recommend!",
    date: '1 week ago',
  },
];

export default function Reviews() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-2xl font-bold text-stone-900">4.9</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            What People Say
          </h2>
          <p className="text-stone-600 text-lg">
            Based on 200+ Google reviews from our lovely community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-stone-700 mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div>
                  <p className="font-semibold text-stone-900 text-sm">{review.name}</p>
                  <p className="text-stone-500 text-xs">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/search?q=haven+cafe+hackney"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 border-2 border-stone-900 text-stone-900 rounded-full font-medium hover:bg-stone-900 hover:text-stone-50 transition-all"
          >
            Read All Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
