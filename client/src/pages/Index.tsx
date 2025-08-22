import React from "react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Star,
  Clock,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";
import heroimage from "./../media/heroimage.jpg";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/ui/navbar";

export default function Index() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-essence-beige font-inter">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroimage})`,
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>
        <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-playfair font-semibold text-essence-black mb-4 uppercase leading-tight">
              Awaken Your Senses
            </h1>
            <p className="text-base md:text-lg text-essence-black opacity-60 mb-8 leading-relaxed">
              Crafted scents for mindful living. Discover our collection of
              premium candles diffusers and mists. Elevate your space, soothe
              your senses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Solid button */}
              <Button className="bg-[#1C2B30] text-white hover:bg-[#1C2B30]/90 px-8 py-3 rounded-xl font-medium transition-all duration-200 h-auto">
                Shop Now
              </Button>

              {/* Outline button */}
              <Button
                variant="outline"
                className="border-2 border-[#47301D] text-[#1C2B30] hover:bg-[#1C2B30] hover:text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 h-auto bg-transparent"
              >
                Explore
              </Button>
            </div>
          </div>
        </div>
        {/* Slider dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="w-2 h-2 bg-white opacity-50 rounded-full"></div>
          <div className="w-2 h-2 bg-white opacity-50 rounded-full"></div>
        </div>
      </section>

      {/* Scrolling Banner */}
      <div className="bg-gray-300 bg-opacity-80 py-4 overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex-shrink-0 px-12">
              <span className="text-essence-black font-medium">
                Free Shipping over 499
              </span>
            </div>
          ))}
        </div>
      </div>
      <style>
        {`
          @keyframes scrollBanner {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scrollBanner 10s linear infinite;
          }
        `}
      </style>

      {/* Product Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              {
                name: "Candles",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/e9fad5879d19b0aca802667e5225c7d77973fb13?width=442",
              },
              {
                name: "Diffusers",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/a4f0c5cfc34804bf787807d66a36c965da5f8faf?width=442",
              },
              {
                name: "Mists Sprays",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/0d40c35f7df9874ce430d515284ff0e1d4e310ff?width=436",
              },
              {
                name: "Aroma Oils",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/441fafa2a4105d1b9ada4f760c82f575b9031087?width=442",
              },
              {
                name: "Gift sets",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/0cdab5b55ca006654503dce9b18f42e66c66480a?width=442",
              },
              {
                name: "Herb Sachets",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/f5f834611530f52d67ae0ad1128c6d354469cfbc?width=442",
              },
            ].map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-full h-40 rounded-xl border border-black overflow-hidden mb-4 shadow-lg hover:shadow-xl transition-shadow">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-medium text-essence-black group-hover:text-essence-primary transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-essence-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl md:text-3xl font-inter text-essence-black">
              Featured Products
            </h2>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#F5F5F5]">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/d29e6b22e5743adc07cf10ea98526e225452ba94?width=538"
                    alt="Cold Brew Coffee Scented Wax Candle"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#CDAF5B] text-white px-3 py-1 rounded-full text-sm">
                      Gourmand
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-essence-black mb-2">
                    Cold Brew Coffee Scented Wax Candle
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-essence-black">
                        ₹ 599
                      </span>
                      <span className="text-essence-gray line-through">
                        ₹ 899
                      </span>
                    </div>
                    <span className="bg-essence-successBg text-essence-success px-3 py-1 rounded-full text-sm font-bold">
                      20% off
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Centered button BELOW grid */}
          <div className="flex justify-center mt-8">
            <button
              className="rounded-xl border border-[#B88E2F] bg-white text-[#B88E2F] font-bold px-6 py-2 
             hover:bg-[#B88E2F] hover:text-white transition-colors duration-300"
            >
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Shop by Mood */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-essence-black mb-4">
                Shop by MOOD
              </h2>
              <p className="text-essence-black mb-8 leading-relaxed">
                Explore our collection based on your desired mood
              </p>
              <button className="border border-essence-black text-essence-black px-8 py-3 rounded-xl hover:bg-essence-black hover:text-white transition-colors duration-300">
                Shop Now
              </button>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Left tall image */}
              <div className="h-96 rounded-xl overflow-hidden">
                <img
                  src="https://source.unsplash.com/random/600x800?yoga"
                  alt="Mood Left"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right column with two stacked images */}
              <div className="space-y-4">
                <div className="h-44 rounded-xl overflow-hidden">
                  <img
                    src="https://source.unsplash.com/random/400x300?coffee"
                    alt="Mood Top"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-44 rounded-xl overflow-hidden">
                  <img
                    src="https://source.unsplash.com/random/400x300?meditation"
                    alt="Mood Bottom"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right tall image */}
              <div className="col-span-2 lg:col-span-1 lg:row-span-2 h-96 rounded-xl overflow-hidden">
                <img
                  src="https://source.unsplash.com/random/600x800?forest"
                  alt="Mood Right"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-16 bg-essence-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-inter text-essence-black text-center mb-12">
            Our Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/d29e6b22e5743adc07cf10ea98526e225452ba94?width=538"
                    alt="Cold Brew Coffee Scented Wax Candle"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1">
                    <span className="bg-essence-goldAccent text-white px-2 py-1 rounded-full text-xs">
                      Gourmand
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-essence-black mb-2">
                    Cold Brew Coffee Scented Wax Candle
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-essence-black">
                        ₹ 599
                      </span>
                      <span className="text-essence-gray line-through">
                        ₹ 899
                      </span>
                    </div>
                    <span className="bg-essence-successBg text-essence-success px-3 py-1 rounded-full text-sm font-bold">
                      20% off
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="border border-essence-primary text-essence-primary px-6 py-2 rounded-xl hover:bg-essence-primary hover:text-white transition-colors">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-essence-lightGold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/3">
              <div className="text-8xl text-essence-black opacity-50 font-nunito font-bold leading-none">
                "
              </div>
              <h2 className="text-xl md:text-2xl font-playfair font-semibold text-essence-black mb-4">
                What our Customers say about us
              </h2>
            </div>

            <div className="lg:w-2/3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:hidden">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 shadow-lg"
                  >
                    <p className="text-essence-black mb-4">
                      "Beautifully packaged and the scents are divine. Will
                      definitely order again."
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-essence-gray rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-essence-black">
                          Lily R.
                        </p>
                        <p className="text-sm text-essence-black">
                          Verified Customer
                        </p>
                      </div>
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden lg:block overflow-hidden">
                <div className="flex space-x-4 animate-scroll-slow">
                  {Array.from({ length: 4 }, (_, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-72 bg-white rounded-lg p-6 shadow-lg"
                    >
                      <p className="text-essence-black mb-4">
                        "Beautifully packaged and the scents are divine. Will
                        definitely order again."
                      </p>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-essence-gray rounded-full"></div>
                        <div>
                          <p className="font-medium text-essence-black">
                            Lily R.
                          </p>
                          <p className="text-sm text-essence-black">
                            Verified Customer
                          </p>
                        </div>
                        <div className="flex space-x-1 ml-auto">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Essence 101 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7f2a760ae209fe54bad06b40d8a8fb6288878d74?width=1492"
                alt="Essence 101"
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-essence-black mb-4">
                Essence 101
              </h2>
              <p className="text-essence-black mb-8 leading-relaxed">
                New to essences? Discover the benefits of candles, diffusers,
                and aromatherapy blends. Learn how to create peaceful rituals at
                home, pick the right scents for your mood, and enjoy safe,
                mindful wellness practices—no experience needed.
              </p>
              <button className="border border-essence-black text-essence-black px-8 py-3 rounded-xl hover:bg-essence-black hover:text-white transition-colors">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-essence-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-essence-black mb-4">
              Latest from our Blog
            </h2>
            <p className="text-essence-black opacity-60">
              Discover wellness tips, aromatherapy guides, and the stories
              behind our handcrafted creations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="relative rounded-lg overflow-hidden h-96 group cursor-pointer"
              >
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/9333b9fef48071313912c422942a70c681ff6b5a?width=722"
                  alt="Blog post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-lg font-adamina mb-2">
                    Explore the magic of aromatherapy
                  </h3>
                  <p className="text-white opacity-60 text-sm mb-3">
                    Best for insomnia and anxiety
                  </p>
                  <div className="flex items-center space-x-2 text-white opacity-60 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>5 mins read</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="border border-essence-primary text-essence-primary px-8 py-3 rounded-xl hover:bg-essence-primary hover:text-white transition-colors">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Join Community */}
      <section className="py-16 bg-essence-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-essence-black mb-4">
            Join our Community
          </h2>
          <p className="text-essence-black opacity-60 mb-8 max-w-2xl mx-auto">
            Get inspired by our community and see how others are creating their
            perfect sanctuary with Essia
          </p>

          <div className="grid grid-cols-3 md:grid-cols-5 gap-1 rounded-xl overflow-hidden max-w-4xl mx-auto">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className={`aspect-square ${
                  index >= 3 ? "hidden md:block" : ""
                }`}
              >
                <img
                  src={`https://api.builder.io/api/v1/image/assets/TEMP/${
                    [
                      "3fdf90a5b38cc7b3e05ca2efea08c30a7cd7a857",
                      "941793dd58a34e6681f9cb570a006cb28386bb43",
                      "439d4e541734fa8ba0c32c8a838ccbce33914a43",
                      "87e8f67cf8a088ebfb47135f082da76915e4c60b",
                      "1065de294a317500d2369e2863c20da5a1934207",
                    ][index]
                  }?width=576`}
                  alt={`Community image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button className="bg-white bg-opacity-60 text-essence-black px-8 py-3 rounded-xl hover:bg-opacity-80 transition-all">
              Follow us on Instagram
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-essence-lightGold py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <h3 className="text-lg font-lora font-medium text-essence-black mb-4">
                Essia
              </h3>
              <p className="text-essence-black opacity-60 text-sm leading-relaxed">
                Transforming spaces through the art of luxury aromatherapy and
                handcrafted candles.
              </p>
              <div className="flex space-x-4 mt-6">
                <Instagram className="w-6 h-6 text-essence-black opacity-60 hover:opacity-100 cursor-pointer" />
                <Twitter className="w-6 h-6 text-essence-black opacity-60 hover:opacity-100 cursor-pointer" />
                <Facebook className="w-6 h-6 text-essence-black opacity-60 hover:opacity-100 cursor-pointer" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-lora font-medium text-essence-black mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-essence-black opacity-60">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Candles
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Diffusers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Essential Oils
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Gift Sets
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-lora font-medium text-essence-black mb-4">
                Support
              </h3>
              <ul className="space-y-2 text-sm text-essence-black opacity-60">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Care Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-lora font-medium text-essence-black mb-4">
                Contact
              </h3>
              <div className="space-y-3 text-sm text-essence-black opacity-60">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>contact@essia.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+91234567890</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Bengaluru, India</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-lora font-medium text-essence-black opacity-60 mb-2">
                  Newsletter
                </h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 text-xs border border-essence-primary border-opacity-50 rounded-l-lg focus:outline-none focus:border-essence-primary"
                  />
                  <button className="bg-essence-black text-white px-4 py-2 text-xs rounded-r-lg hover:bg-essence-primary transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-essence-black mt-12 pt-8 text-center">
            <p className="text-essence-black text-sm">
              ©2025 Essia. All rights reserved. Made with love for your
              wellbeing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
