import React from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Star,
  Clock,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";
import relax from "../media/relax.png";
import meditation from "../media/meditation.png";
import runn from "../media/runn.png";


export default function Essence() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-inter">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[671px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://api.builder.io/api/v1/image/assets/TEMP/68753742e8b2dd243bd411c34b83ae7466c90012?width=3459')`,
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>
        <div className="relative z-10 flex items-center min-h-[671px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-semibold text-black/80 mb-6 uppercase leading-tight">
              Awaken Your Senses
            </h1>
            <p className="text-base lg:text-lg text-black/60 mb-8 leading-relaxed max-w-md">
              Crafted scents for mindful living. Discover our collection of
              premium candles diffusers and mists. Elevate your space, soothe
              your senses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-[#1C2B30] text-white hover:bg-[#1C2B30]/90 px-8 py-3 rounded-xl font-medium transition-all duration-200 h-auto">
                Shop Now
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#47301D] text-black hover:bg-[#1C2B30] hover:text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 h-auto bg-transparent"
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
      <div className="bg-[#D3C8C8CC] py-4 overflow-hidden">
        <div className="flex animate-scrollBanner whitespace-nowrap">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="flex-shrink-0 px-16">
              <span className="text-black font-medium">
                Free Shipping over 499
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Product Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              {
                name: "Candles",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/90b21206757d67142ba8d160089ecb7888df3169?width=442",
              },
              {
                name: "Diffusers",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/14609551fcc0158d4f8ae2bbec936451332cbe08?width=442",
              },
              {
                name: "Mists Sprays",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/e9a3cde0188b40a45a986196bc0a0a5e1d607b8f?width=436",
              },
              {
                name: "Aroma Oils",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/c033cd430dd63a8a1908dead93df29ee5117d4da?width=442",
              },
              {
                name: "Gift sets",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/b63f2332962d506ea76d10e2ebd5234bd5aa6607?width=442",
              },
              {
                name: "Herb Sachets",
                image:
                  "https://api.builder.io/api/v1/image/assets/TEMP/e19e63905a8162aec492fd90c43cb8eefdaedf1d?width=442",
              },
            ].map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-full h-40 rounded-xl overflow-hidden mb-3 transition-transform hover:scale-105">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-medium text-black/60 group-hover:text-black transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-inter text-black/70">
              Featured Products
            </h2>
          </div>

          {/* Product grid - Responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-[#CCC] overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/684a6718e436a227029948f649989cdd18291ab2?width=538"
                    alt="Cold Brew Coffee Scented Wax Candle"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#CDAF5B] text-white px-2 py-1 rounded-full text-xs">
                      Gourmand
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-lg font-medium text-black opacity-60 mb-5 line-clamp-2">
                    Cold Brew Coffee Scented Wax Candle
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-black opacity-70">
                        ₹ 599
                      </span>
                      <span className="text-[#B0B0B0] line-through text-base font-poppins">
                        ₹ 899
                      </span>
                    </div>
                    <span className="bg-[#F0FDF4] text-[#249B3E] px-2 py-1 rounded-full text-xs font-bold">
                      20% off
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="flex justify-center mt-6">
            <button className="border border-[#B88E2F] bg-white text-[#B88E2F] font-bold px-6 py-2 rounded-xl hover:bg-[#B88E2F] hover:text-white transition-colors duration-300">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Shop by MOOD */}
      <section className="py-16 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-[#1A1A1A] mb-4">
                Shop by MOOD
              </h2>
              <p className="text-black mb-8 leading-relaxed">
                Explore our collection based on your desired mood
              </p>
              <Button
                variant="outline"
                className="border border-[#47301D] text-black px-8 py-3 rounded-xl hover:bg-[#47301D] hover:text-white transition-colors duration-300 h-auto"
              >
                Shop Now
              </Button>
            </div>

            {/* Mood Image Grid */}
            <div className="grid grid-cols-2 gap-2 h-96">
              <div className="rounded-xl overflow-hidden bg-[#F2EDE8]">
                <img
                  src={relax}
                  alt="Relaxing Mood"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2">
                <div className="h-[180px] rounded-xl overflow-hidden bg-[#F2EDE8]">
                  <img
                    src={runn}
                    alt="Meditation Mood"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-[180px] rounded-xl overflow-hidden bg-[#F2EDE8]">
                  <img
                    src={meditation}
                    alt="Spa Mood"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-inter text-black/70 text-center mb-8">
            Our Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-[#CCC] overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative">
                  <img
                    src={`https://api.builder.io/api/v1/image/assets/TEMP/${
                      [
                        "7b4f0e7a9e6367ae1951d94d00c5aea37774cf4b",
                        "bab1c215fb92fac2d69a2dfb3de8655100af7994",
                        "63f7fcc074b3e73722e73137b7649fcb9048af92",
                        "684a6718e436a227029948f649989cdd18291ab2",
                        "d6cf8e853d7a23bca1835492c9b61cf10193eab7",
                        "91e66f648ac8f321f39834df2065104ad585f171",
                        "c54eb3166c18b022092197954fdbd8a37eaf953e",
                        "a1349e8286bd5b7b5fb7416a7b3dbfae0dc2eb85",
                      ][index % 8]
                    }?width=538`}
                    alt="Cold Brew Coffee Scented Wax Candle"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#CDAF5B] text-white px-2 py-1 rounded-full text-xs">
                      Gourmand
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-lg font-medium text-black opacity-60 mb-5 line-clamp-2">
                    Cold Brew Coffee Scented Wax Candle
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-black opacity-70">
                        ₹ 599
                      </span>
                      <span className="text-[#B0B0B0] line-through text-base font-poppins">
                        ₹ 899
                      </span>
                    </div>
                    <span className="bg-[#F0FDF4] text-[#249B3E] px-2 py-1 rounded-full text-xs font-bold">
                      20% off
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="border border-[#B88E2F] text-[#B88E2F] px-6 py-2 rounded-xl hover:bg-[#B88E2F] hover:text-white transition-colors font-bold">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-[#B88E2F]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="lg:w-1/4">
              <div className="text-8xl text-black/50 font-nunito font-bold leading-none mb-4">
                "
              </div>
              <h2 className="text-xl md:text-2xl font-playfair font-semibold text-[#1A1A1A]">
                What our Customers say about us
              </h2>
            </div>

            <div className="lg:w-3/4">
              {/* Mobile: Grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 shadow-lg"
                  >
                    <p className="text-black mb-4 text-sm leading-normal">
                      "Beautifully packaged and the scents are divine. Will
                      definitely order again."
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-black text-sm">
                          Lily R.
                        </p>
                        <p className="text-xs text-black">Verified Customer</p>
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

              {/* Desktop: Scrolling layout */}
              <div className="hidden lg:block overflow-hidden">
                <div className="flex space-x-3 animate-scrollSlow">
                  {Array.from(
                    { length: 12 },
                    (
                      _,
                      index 
                    ) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-[277px] bg-white rounded-lg p-4 shadow-lg"
                      >
                        <p className="text-black mb-4 text-sm leading-normal">
                          "Beautifully packaged and the scents are divine. Will
                          definitely order again."
                        </p>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                          <div className="flex-1">
                            <p className="font-medium text-black text-sm">
                              Lily R.
                            </p>
                            <p className="text-xs text-black">
                              Verified Customer
                            </p>
                          </div>
                          <div className="flex space-x-1">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-[#FACC15] text-[#FACC15]"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Essence 101 */}
      <section className="py-16 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/d074a4c57f11236d5b3b92403214966a1deb909b?width=1492"
                alt="Essence 101"
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-[#1A1A1A] mb-6">
                Essence 101
              </h2>
              <p className="text-black mb-8 leading-relaxed">
                New to essences? Discover the benefits of candles, diffusers,
                and aromatherapy blends. Learn how to create peaceful rituals at
                home, pick the right scents for your mood, and enjoy safe,
                mindful wellness practices—no experience needed.
              </p>
              <Button
                variant="outline"
                className="border border-[#47301D] text-black px-8 py-3 rounded-xl hover:bg-[#47301D] hover:text-white transition-colors h-auto"
              >
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-[#EEE9E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-[#1A1A1A] mb-4">
              Latest from our Blog
            </h2>
            <p className="text-[#1A1A1A]/60 max-w-lg mx-auto">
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
                  src={`https://api.builder.io/api/v1/image/assets/TEMP/${
                    [
                      "7bdb6328cf7413838e460a9c87977c9567ac32ed",
                      "9bd5adf1729f331120a6a74df792290ebb6b9553",
                      "297c092098740eeb4d85d87edd0a9d391c9896aa",
                    ][index]
                  }?width=722`}
                  alt="Blog post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-lg font-adamina mb-2">
                    Explore the magic of aromatherapy
                  </h3>
                  <p className="text-white/60 text-sm mb-3">
                    Best for insomnia and anxiety
                  </p>
                  <div className="flex items-center space-x-2 text-white/60 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>5 mins read</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="border border-[#B88E2F] text-[#B88E2F] px-8 py-3 rounded-xl hover:bg-[#B88E2F] hover:text-white transition-colors font-bold">
              Show More
            </button>
          </div>
        </div>
      </section>

      {/* Join Community */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-playfair font-semibold text-[#1A1A1A] mb-4">
            Join our Community
          </h2>
          <p className="text-black/60 mb-8 max-w-2xl mx-auto">
            Get inspired by our community and see how others are creating their
            perfect sanctuary with Essia
          </p>

          <div className="relative mb-8">
            <div className="bg-[#F2EDE8] rounded-xl overflow-hidden">
              <div className="flex space-x-0">
                {Array.from({ length: 5 }, (_, index) => (
                  <div
                    key={index}
                    className="flex-1 aspect-square border border-black/10"
                  >
                    <img
                      src={`https://api.builder.io/api/v1/image/assets/TEMP/${
                        [
                          "f8d599f5c53ac750aa35fe3db69aebc15e7dd63e",
                          "b1317912f50c83cb24a1cdd1e46a77821ed9eb9e",
                          "ca749e48e6d26a8f3ea18d2023695f1322be3c51",
                          "6cd1d7face9ea70e6aaf0d908b400d37f53204ac",
                          "afb6b5d7ca0305c2d21f55ff969476c15354ebb4",
                        ][index]
                      }?width=576`}
                      alt={`Community image ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-white/60 backdrop-blur-sm text-black px-8 py-3 rounded-xl hover:bg-white/80 transition-all">
                Follow us on Instagram
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
