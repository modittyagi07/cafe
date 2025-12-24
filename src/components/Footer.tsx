import { Coffee, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-6 h-6 text-amber-600" />
              <span className="font-serif text-xl font-semibold text-stone-50">Haven Café</span>
            </div>
            <p className="text-stone-400 mb-4">
              Your everyday coffee spot in the heart of Hackney. Serving specialty coffee,
              fresh food, and warm hospitality since 2020.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@havencafe.co.uk"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-stone-50 mb-4">Visit Us</h3>
            <address className="not-italic text-stone-400 text-sm space-y-2">
              <p>42 Mare Street</p>
              <p>Hackney, London E8 4RP</p>
              <p className="pt-2">020 7946 0958</p>
              <p>hello@havencafe.co.uk</p>
            </address>
          </div>

          <div>
            <h3 className="font-semibold text-stone-50 mb-4">Hours</h3>
            <div className="text-stone-400 text-sm space-y-2">
              <p>Monday - Friday</p>
              <p className="font-medium text-stone-300">7:00 AM - 6:00 PM</p>
              <p className="pt-2">Saturday - Sunday</p>
              <p className="font-medium text-stone-300">8:00 AM - 7:00 PM</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 text-center text-stone-500 text-sm">
          <p>&copy; 2024 Haven Café. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
