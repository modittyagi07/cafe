export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900">
              A Local Haven in the Heart of Hackney
            </h2>
            <div className="space-y-4 text-stone-600 text-lg leading-relaxed">
              <p>
                We opened Haven Café with a simple idea: create a space where the community can gather,
                work, and enjoy exceptional coffee in a welcoming atmosphere.
              </p>
              <p>
                Every cup is crafted with care using ethically sourced beans, and our kitchen prepares
                fresh food daily from local suppliers. Whether you're here for a quick espresso or
                settling in for the afternoon, you're always welcome.
              </p>
              <p className="font-medium text-stone-700">
                More than just coffee – we're your neighborhood gathering place.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee preparation"
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
              <img
                src="https://images.pexels.com/photos/1415555/pexels-photo-1415555.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Café interior"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Fresh pastries"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
              <img
                src="https://images.pexels.com/photos/1833321/pexels-photo-1833321.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Latte art"
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
