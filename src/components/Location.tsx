import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Visit Us
          </h2>
          <p className="text-stone-600 text-lg">
            We're located in the heart of Hackney, just a short walk from the station
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-700/10 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-lg mb-1">Address</h3>
                <p className="text-stone-600">
                  42 Mare Street<br />
                  Hackney, London E8 4RP
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-700/10 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-lg mb-2">Opening Hours</h3>
                <div className="space-y-1 text-stone-600">
                  <p className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">7:00 AM - 6:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Saturday - Sunday</span>
                    <span className="font-medium">8:00 AM - 7:00 PM</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-700/10 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-lg mb-1">Contact</h3>
                <p className="text-stone-600">
                  020 7946 0958<br />
                  hello@havencafe.co.uk
                </p>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=42+Mare+Street+Hackney+London+E8+4RP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-700 text-stone-50 rounded-full font-medium hover:bg-amber-800 transition-all transform hover:scale-105"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </div>

          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.9891153655996!2d-0.05588842346854401!3d51.54331107181829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761cb8e5b6c4ab%3A0x3b5d5c8e8e8e8e8e!2sMare%20St%2C%20London%20E8!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Haven Café Location"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-stone-50/95 backdrop-blur-sm border-t border-stone-200 md:hidden z-40">
        <div className="flex gap-3">
          <a
            href="https://maps.google.com/?q=42+Mare+Street+Hackney+London+E8+4RP"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 bg-amber-700 text-stone-50 rounded-full font-medium text-center hover:bg-amber-800 transition-colors"
          >
            Directions
          </a>
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-1 py-3 bg-stone-900 text-stone-50 rounded-full font-medium hover:bg-stone-800 transition-colors"
          >
            Menu
          </button>
        </div>
      </div>
    </section>
  );
}
