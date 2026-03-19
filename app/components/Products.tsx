import { ImageWithFallback } from './figma/ImageWithFallback';
import { Droplets, Leaf, Zap } from 'lucide-react';

const products = [
  {
    name: 'Tropical Sunrise',
    description: 'Mango, pineapple, and passion fruit blended to perfection',
    image: '/fruituptropicalsunrise.png',
    color: 'from-orange-400/20 to-yellow-400/20',
    icon: Droplets,
  },
  {
    name: 'Green Vitality',
    description: 'Kiwi, green apple, and spinach for a healthy boost',
    image: '/fruitupgreenvitality.png',
    color: 'from-green-400/20 to-emerald-400/20',
    icon: Leaf,
  },
  {
    name: 'Berry Blast',
    description: 'Strawberry, blueberry, and raspberry explosion',
    image: '/fruitupberryblast.png',
    color: 'from-pink-400/20 to-rose-400/20',
    icon: Zap,
  },
];

export function Products() {
  return (
    <section id="products" className="relative py-24 px-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-green-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 flex flex-col items-center">
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-4">
            <span className="text-white/90">Our Signature Blends</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center whitespace-nowrap">
            Taste the Rainbow
          </h2>
          <p className="text-xl text-white/70 max-w-2xl text-center">
            Each blend is carefully crafted to deliver maximum flavor and nutrition
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="group relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:bg-white/15"
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative p-6 space-y-6">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                    <Icon className="text-white" size={28} />
                  </div>

                  {/* Image */}
                  <div className="relative rounded-2xl overflow-hidden h-64">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Text */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white">
                      {product.name}
                    </h3>
                    <p className="text-white/70">
                      {product.description}
                    </p>
                  </div>

                  {/* Button */}
                  <button className="w-full py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white font-semibold hover:bg-white/30 transition-all duration-300 group-hover:bg-white group-hover:text-purple-700">
                    Try Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
