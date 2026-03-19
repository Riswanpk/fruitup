import { Heart, Shield, Sprout, Award } from 'lucide-react';

const features = [
  {
    icon: Sprout,
    title: 'Farm Fresh',
    description: 'Sourced directly from organic farms within 24 hours of harvest',
  },
  {
    icon: Shield,
    title: 'No Preservatives',
    description: 'Pure and natural with zero artificial additives or preservatives',
  },
  {
    icon: Heart,
    title: 'Health First',
    description: 'Packed with vitamins, minerals, and antioxidants for your wellbeing',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in taste and quality across the nation',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 flex flex-col items-center">
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-4">
            <span className="text-white/90">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white text-center max-w-2xl">
            The Fruitup Difference
          </h2>
          <p className="text-xl text-white/70 max-w-2xl text-center">
            We're committed to bringing you the highest quality juices with transparency and care
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={32} />
                  </div>

                  {/* Text */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Our Commitment to Sustainability
              </h3>
              <p className="text-white/80 leading-relaxed">
                At Fruitup, we believe in protecting our planet. Our bottles are 100% recyclable,
                and we partner with local farms to reduce our carbon footprint. Every purchase supports
                sustainable farming practices and helps preserve the environment for future generations.
              </p>
              <div className="flex gap-4 mt-6">
                <div className="flex-1 text-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <div className="text-2xl font-bold text-white">100%</div>
                  <div className="text-sm text-white/70">Recyclable</div>
                </div>
                <div className="flex-1 text-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <div className="text-2xl font-bold text-white">Carbon</div>
                  <div className="text-sm text-white/70">Neutral</div>
                </div>
                <div className="flex-1 text-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <div className="text-2xl font-bold text-white">Local</div>
                  <div className="text-sm text-white/70">Sourcing</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 p-6">
                <img
                  src="/fruitupsustainability.png"
                  alt="Sustainability"
                  className="w-full h-80 object-cover rounded-xl"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-green-400/30 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-400/30 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
