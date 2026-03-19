import { Mail, ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section id="contact" className="relative py-24 px-4">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[3rem] p-12 md:p-16 shadow-2xl overflow-hidden">
          {/* Decorative background gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl"></div>

          <div className="relative text-center space-y-8 flex flex-col items-center">
            {/* Icon */}
            <div className="inline-flex w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl items-center justify-center border border-white/30 shadow-xl">
              <Mail className="text-white" size={36} />
            </div>

            {/* Heading */}
            <div className="space-y-4 flex flex-col items-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white text-center max-w-2xl">
                Stay Fresh with Us
              </h2>
              <p className="text-center text-xl text-white/80 max-w-2xl">
                Subscribe to our newsletter and get exclusive offers, new flavor announcements, and health tips delivered to your inbox.
              </p>
            </div>

            {/* Email Form */}
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200"
                />
                <button className="group px-8 py-4 bg-white backdrop-blur-md rounded-full text-purple-700 font-semibold hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2">
                  Subscribe
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
                </button>
              </div>
              <p className="mt-4 text-sm text-white/60">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>

            {/* Social Proof */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full border-2 border-white/30"></div>
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full border-2 border-white/30"></div>
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-400 rounded-full border-2 border-white/30"></div>
                </div>
                <span className="text-white/80 text-sm">10,000+ subscribers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white/80 text-sm">4.9/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
