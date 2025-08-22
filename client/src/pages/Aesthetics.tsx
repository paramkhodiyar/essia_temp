import React from 'react';
import { Star, Clock, Search, ShoppingCart, User, Menu } from 'lucide-react';
import Navbar from '@/components/ui/navbar';
const Aesthetics = () => {
  const productCategories = [
    {
      name: "Candles",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/6efe20a5324b290c34419572df1b6cb7a74fb8a0?width=442"
    },
    {
      name: "Diffusers", 
      image: "https://api.builder.io/api/v1/image/assets/TEMP/14609551fcc0158d4f8ae2bbec936451332cbe08?width=442"
    },
    {
      name: "Mists Sprays",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/e9a3cde0188b40a45a986196bc0a0a5e1d607b8f?width=436"
    },
    {
      name: "Aroma Oils",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c033cd430dd63a8a1908dead93df29ee5117d4da?width=442"
    },
    {
      name: "Gift sets",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/b63f2332962d506ea76d10e2ebd5234bd5aa6607?width=442"
    },
    {
      name: "Herb Sachets",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/e19e63905a8162aec492fd90c43cb8eefdaedf1d?width=442"
    }
  ];

  const artworkImages = [
    "https://api.builder.io/api/v1/image/assets/TEMP/c7f44848a753833ecf433cdc3105b5b04860f558?width=532",
    "https://api.builder.io/api/v1/image/assets/TEMP/a549812dd40b9a27f62b6e9e771860ef605b2308?width=528",
    "https://api.builder.io/api/v1/image/assets/TEMP/a2c936f92cdc1fdae63af0f37db09efdf360b783?width=532",
    "https://api.builder.io/api/v1/image/assets/TEMP/5d3ec63dfeea50782fa7ca495c3fc1e007b3cf38?width=550",
    "https://api.builder.io/api/v1/image/assets/TEMP/7dfbbcc34ca99cff95da4aec5e33f911ac394cbd?width=532"
  ];

  const featuredProducts = [
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/684a6718e436a227029948f649989cdd18291ab2?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: "₹ 599",
      originalPrice: "₹ 899",
      discount: "20% off"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/7b4f0e7a9e6367ae1951d94d00c5aea37774cf4b?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: "₹ 599",
      originalPrice: "₹ 899",
      discount: "20% off"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/bab1c215fb92fac2d69a2dfb3de8655100af7994?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: "₹ 599",
      originalPrice: "₹ 899",
      discount: "20% off"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/63f7fcc074b3e73722e73137b7649fcb9048af92?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: "₹ 599",
      originalPrice: "₹ 899",
      discount: "20% off"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/79e82c22cb31d9c7957288b80845e272118f3c28?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: "₹ 599",
      originalPrice: "₹ 899",
      discount: "20% off"
    }
  ];

  const communityImages = [
    "https://api.builder.io/api/v1/image/assets/TEMP/f8d599f5c53ac750aa35fe3db69aebc15e7dd63e?width=576",
    "https://api.builder.io/api/v1/image/assets/TEMP/b1317912f50c83cb24a1cdd1e46a77821ed9eb9e?width=576",
    "https://api.builder.io/api/v1/image/assets/TEMP/ca749e48e6d26a8f3ea18d2023695f1322be3c51?width=576",
    "https://api.builder.io/api/v1/image/assets/TEMP/6cd1d7face9ea70e6aaf0d908b400d37f53204ac?width=576",
    "https://api.builder.io/api/v1/image/assets/TEMP/afb6b5d7ca0305c2d21f55ff969476c15354ebb4?width=576"
  ];

  const testimonials = [
    {
      text: "Beautifully packaged and the scents are divine. Will definitely order again.",
      name: "Lily R.",
      role: "Verified Customer",
      rating: 5
    },
    {
      text: "Beautifully packaged and the scents are divine. Will definitely order again.",
      name: "Lily R.",
      role: "Verified Customer", 
      rating: 5
    },
    {
      text: "Beautifully packaged and the scents are divine. Will definitely order again.",
      name: "Lily R.",
      role: "Verified Customer",
      rating: 5
    },
    {
      text: "Beautifully packaged and the scents are divine. Will definitely order again.",
      name: "Lily R.",
      role: "Verified Customer",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-inter">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center min-h-[572px]">
            <div className="flex-1 max-w-lg py-12 lg:py-0">
              <h1 className="text-3xl md:text-4xl lg:text-[42px] font-playfair font-semibold text-black/80 mb-6 leading-tight capitalize">
                Become an artist
              </h1>
              <p className="text-base text-black/60 mb-8 leading-relaxed max-w-md">
                Crafted scents for mindful living. Discover our collection of premium candles diffusers and mists. Elevate your space, soothe your senses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-[#1C2B30] text-white rounded-xl font-medium hover:bg-[#1C2B30]/90 transition-colors">
                  Get Started
                </button>
                <button className="px-8 py-4 border border-[#47301D] text-black rounded-xl font-medium hover:bg-[#47301D]/5 transition-colors">
                  Explore
                </button>
              </div>
            </div>
            <div className="flex-1 lg:ml-8">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/bc914741f1fb1b4a5e446ce2434e999964088d22?width=1786"
                alt="Artist illustration"
                className="w-full h-auto max-w-2xl"
              />
            </div>
          </div>
        </div>

        {/* Slider dots */}
        <div className="flex justify-center space-x-2 pb-8">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="w-2 h-2 bg-white/50 rounded-full"></div>
          <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        </div>
      </section>

      {/* Scrolling Banner */}
      <div className="bg-[#D3C8C8CC] py-4 overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="flex-shrink-0 px-12">
              <span className="text-black font-medium">Free Shipping over 499</span>
            </div>
          ))}
        </div>
      </div>

      {/* Product Variety */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {productCategories.map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-3">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-medium text-black/60 group-hover:text-[#B88E2F] transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Artworks */}
      <section className="bg-white py-12 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-inter text-black">Top Artworks</h2>
            <button className="px-4 py-2 border border-[#B88E2F] text-[#B88E2F] rounded-xl font-semibold hover:bg-[#B88E2F] hover:text-white transition-colors">
              View More
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {artworkImages.map((image, index) => (
              <div key={index} className="aspect-[4/5] rounded-xl overflow-hidden bg-gray-200">
                <img 
                  src={image}
                  alt={`Artwork ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-inter text-black/70 mb-8">Featured Products</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {featuredProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-300 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative aspect-[4/3]">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#CDAF5B] text-white px-3 py-1 rounded-full text-xs">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-black/60 mb-4 line-clamp-2">
                    {product.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-black/70">{product.price}</span>
                      <span className="text-[#B0B0B0] line-through text-sm">{product.originalPrice}</span>
                    </div>
                    <span className="bg-[#F0FDF4] text-[#249B3E] px-3 py-1 rounded-full text-xs font-bold">
                      {product.discount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-8">
            <button className="px-4 py-2 border border-[#B88E2F] text-[#B88E2F] rounded-xl font-semibold hover:bg-[#B88E2F] hover:text-white transition-colors">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-[#EEE9E1] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-playfair font-semibold text-[#1A1A1A] mb-4">Latest from our Blog</h2>
          <p className="text-[#1A1A1A]/60 mb-12 max-w-2xl mx-auto">
            Discover wellness tips, aromatherapy guides, and the stories behind our handcrafted creations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              "https://api.builder.io/api/v1/image/assets/TEMP/a0f869607c242308a1886ec5d5c385e669d43c64?width=722",
              "https://api.builder.io/api/v1/image/assets/TEMP/9bd5adf1729f331120a6a74df792290ebb6b9553?width=720",
              "https://api.builder.io/api/v1/image/assets/TEMP/7f0f6b27c9167b15fc9a860f4d73507434d4bcba?width=722"
            ].map((image, index) => (
              <div key={index} className="relative h-96 rounded-lg overflow-hidden group cursor-pointer">
                <img 
                  src={image}
                  alt={`Blog post ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-lg font-adamina mb-2">Explore the magic of aromatherapy</h3>
                  <p className="text-white/60 text-sm mb-2">Best for insomnia and anxiety</p>
                  <div className="flex items-center space-x-2 text-white/60 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>5 mins read</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="px-8 py-3 border border-[#B88E2F] text-[#B88E2F] rounded-xl font-semibold hover:bg-[#B88E2F] hover:text-white transition-colors">
            Show More
          </button>
        </div>
      </section>

      {/* Become an Artist CTA */}
      <section className="bg-white py-16 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex-1 lg:pr-8">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/e013c9b6ddbc609eb73a10dafb25e322dda13d66?width=1492"
                alt="Artist workspace"
                className="w-full h-auto max-w-lg mx-auto lg:mx-0"
              />
            </div>
            <div className="flex-1 mt-8 lg:mt-0 lg:pl-8">
              <h2 className="text-2xl lg:text-3xl font-playfair font-semibold text-[#1A1A1A] mb-4">
                Become an Artist
              </h2>
              <p className="text-black/60 mb-8 leading-relaxed">
                Become an artist with Essia. Share your creativity, sell your designs, and turn your passion into earnings. Become an artist with Essia. Share your creativity, sell your designs, and turn your passion into earnings.
              </p>
              <button className="px-12 py-4 border border-[#47301D] text-black rounded-xl font-medium hover:bg-[#47301D]/5 transition-colors">
                Upload Designs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-inter text-black/70 text-center mb-12">Our Products</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-300 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative aspect-[4/3]">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#CDAF5B] text-white px-3 py-1 rounded-full text-xs">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-black/60 mb-4 line-clamp-2">
                    {product.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-black/70">{product.price}</span>
                      <span className="text-[#B0B0B0] line-through text-sm">{product.originalPrice}</span>
                    </div>
                    <span className="bg-[#F0FDF4] text-[#249B3E] px-3 py-1 rounded-full text-xs font-bold">
                      {product.discount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <button className="px-4 py-2 border border-[#B88E2F] text-[#B88E2F] rounded-xl font-semibold hover:bg-[#B88E2F] hover:text-white transition-colors">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-[#B88E2F]/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start">
            <div className="lg:w-1/4 mb-8 lg:mb-0">
              <div className="text-8xl font-nunito font-bold text-black/50 leading-none mb-4">"</div>
              <h2 className="text-xl font-playfair font-semibold text-[#1A1A1A]">
                What our Customers say about us
              </h2>
            </div>
            
            <div className="lg:w-3/4 lg:pl-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-lg min-w-[277px]">
                    <p className="text-black mb-6 text-sm leading-relaxed">"{testimonial.text}"</p>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-300 rounded-full mr-4"></div>
                      <div className="flex-1">
                        <p className="text-black font-medium">{testimonial.name}</p>
                        <p className="text-black/60 text-xs">{testimonial.role}</p>
                      </div>
                      <div className="flex space-x-1">
                        {Array.from({ length: testimonial.rating }, (_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Community */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-playfair font-semibold text-[#1A1A1A] mb-4">Join our Community</h2>
          <p className="text-black/60 mb-8 max-w-2xl mx-auto">
            Get inspired by our community and see how others are creating their perfect sanctuary with Essia
          </p>
          
          <div className="relative bg-[#F2EDE8] rounded-lg overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-5">
              {communityImages.map((image, index) => (
                <div key={index} className="aspect-square">
                  <img 
                    src={image}
                    alt={`Community ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl px-8 py-4">
                <span className="text-black font-medium">Follow us on Instagram</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#B88E2F]/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="text-lg font-lora font-medium text-black mb-4">Essia</h3>
              <p className="text-black/60 text-sm leading-relaxed">
                Transforming spaces through the art of luxury aromatherapy and handcrafted candles.
              </p>
              <div className="flex space-x-4 mt-6">
                <div className="w-6 h-6 text-black/60 cursor-pointer hover:text-black">📷</div>
                <div className="w-6 h-6 text-black/60 cursor-pointer hover:text-black">🐦</div>
                <div className="w-6 h-6 text-black/60 cursor-pointer hover:text-black">📘</div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-lora font-medium text-black mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">Candles</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Diffusers</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Essential Oils</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Gift Sets</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-lora font-medium text-black mb-4">Support</h3>
              <ul className="space-y-3 text-sm text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Care Guide</a></li>
                <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-lora font-medium text-black mb-4">Contact</h3>
              <div className="space-y-3 text-sm text-black/60">
                <div className="flex items-center space-x-2">
                  <span>📧</span>
                  <span>contact@essia.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>📞</span>
                  <span>+91234567890</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>📍</span>
                  <span>Bengaluru, India</span>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-lg font-lora text-black/60 mb-3">Newsletter</h4>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 border border-[#B88E2F]/50 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
                  />
                  <button className="px-4 py-2 bg-[#7E6A52] text-white rounded-r-lg text-sm hover:bg-[#7E6A52]/90 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-black pt-6">
            <p className="text-center text-black text-sm">
              ©2025 Essia. All rights reserved. Made with love for your wellbeing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Aesthetics;
