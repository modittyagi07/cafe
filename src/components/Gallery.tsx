const galleryImages = [
  {
    url: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Latte with art',
    span: 'md:col-span-2',
  },
  {
    url: 'https://images.pexels.com/photos/1833321/pexels-photo-1833321.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Cappuccino',
    span: '',
  },
  {
    url: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Fresh pastries',
    span: '',
  },
  {
    url: 'https://images.pexels.com/photos/1907227/pexels-photo-1907227.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Breakfast plate',
    span: 'md:col-span-2',
  },
  {
    url: 'https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Barista at work',
    span: 'md:row-span-2',
  },
  {
    url: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Croissant',
    span: '',
  },
  {
    url: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Café interior',
    span: '',
  },
  {
    url: 'https://images.pexels.com/photos/1415555/pexels-photo-1415555.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Cozy corner',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            A Glimpse Inside
          </h2>
          <p className="text-stone-600 text-lg">
            Follow us @havencafe for daily inspiration
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${image.span}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
