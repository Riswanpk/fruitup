import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-3xl font-bold text-white tracking-tight">
              fruit<span className="text-yellow-300">up</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white/90 hover:text-white transition-colors duration-200">
              Home
            </a>
            <a href="#products" className="text-white/90 hover:text-white transition-colors duration-200">
              Products
            </a>
            <a href="#about" className="text-white/90 hover:text-white transition-colors duration-200">
              About
            </a>
            <a href="#contact" className="text-white/90 hover:text-white transition-colors duration-200">
              Contact
            </a>
            <button className="px-6 py-2.5 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/30 transition-all duration-200 shadow-lg hover:shadow-xl">
              Order Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden backdrop-blur-xl bg-white/10 border-t border-white/20">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <a
              href="#home"
              className="block px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              Home
            </a>
            <a
              href="#products"
              className="block px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              Products
            </a>
            <a
              href="#about"
              className="block px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              About
            </a>
            <a
              href="#contact"
              className="block px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
            >
              Contact
            </a>
            <button className="w-full mt-2 px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/30 transition-all duration-200">
              Order Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
