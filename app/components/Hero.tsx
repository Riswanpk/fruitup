import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
            <Sparkles className="text-yellow-300" size={16} />
            <span className="text-white/90 text-sm">100% Natural & Fresh</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Pure Freshness in Every Sip
          </h1>

          <p className="text-xl text-white/80 max-w-lg">
            Experience the perfect blend of nature's finest fruits. Refreshing, nutritious, and absolutely delicious.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-4">
            <button className="group px-6 py-3 bg-white backdrop-blur-md rounded-full text-purple-700 font-semibold hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2">
              Explore Flavors
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </button>
            <button className="px-6 py-3 bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300 shadow-xl">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">100%</div>
              <div className="text-sm text-white/70">Natural</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">0</div>
              <div className="text-sm text-white/70">Sugar Added</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-white/70">Vitamins</div>
            </div>
          </div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl p-8 transform hover:scale-105 transition-transform duration-500">
            <ImageWithFallback
              src="/fruituplaunch.png"
              alt="Fresh tropical fruits"
              className="w-full h-[500px] object-cover rounded-2xl"
            />
            {/* Floating badge */}
            <div className="absolute top-12 right-12 px-6 py-3 bg-white backdrop-blur-md rounded-full shadow-xl">
              <span className="text-purple-700 font-bold">Fresh Daily</span>
            </div>
          </div>

          {/* Decorative glass elements */}
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-yellow-300/30 to-orange-400/30 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-pink-300/30 to-purple-400/30 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  );
}
