import React, { useState } from 'react';
import { Search, ChevronDown, X, Check } from 'lucide-react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';


const CandleProduct = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    keywords: ['Spring', 'Woody', 'Strongsmell'],
    intensity: ['Strong'],
    colors: ['Yellow'],
    fragrances: [],
    priceRange: [0, 100]
  });

  const [sortBy, setSortBy] = useState('Popular');
  const [currentPage, setCurrentPage] = useState(1);

  const products = [
    {
      id: 1,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/7b4f0e7a9e6367ae1951d94d00c5aea37774cf4b?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 2,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/bab1c215fb92fac2d69a2dfb3de8655100af7994?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 3,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/63f7fcc074b3e73722e73137b7649fcb9048af92?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 4,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/d6cf8e853d7a23bca1835492c9b61cf10193eab7?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 5,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/91e66f648ac8f321f39834df2065104ad585f171?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 6,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c54eb3166c18b022092197954fdbd8a37eaf953e?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 7,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8106e474d02d37a5c4fce1181e57c324e8733da4?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 8,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/61559ebe8dbab37f4dab8ac6875c322d6e32a4d0?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    },
    {
      id: 9,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/724c6b0524066ed7a2133627c9b748598ed37dc0?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off"
    }
  ];

  const removeKeyword = (keyword: string) => {
    setSelectedFilters({
      ...selectedFilters,
      keywords: selectedFilters.keywords.filter(k => k !== keyword)
    });
  };

  type Filters = {
  keywords: string[];
  intensity: string[];
  colors: string[];
  fragrances: string[];
  priceRange: [number, number];
};

const toggleFilter = (category: keyof Omit<Filters, 'priceRange'>, value: string) => {
  setSelectedFilters(prev => ({
    ...prev,
    [category]: prev[category].includes(value)
      ? prev[category].filter(item => item !== value)
      : [...prev[category], value]
  }));
};
  const ProductCard = ({ product }: { product: typeof products[0] }) => (
    <div className="bg-white rounded-xl border border-gray-300 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3]">
        <img 
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-[#CDAF5B] text-white px-3 py-1 rounded-full text-xs font-medium">
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-black opacity-60 mb-5 line-clamp-2">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-black opacity-70">₹ {product.price}</span>
            <span className="text-[#B0B0B0] line-through text-base">₹ {product.originalPrice}</span>
          </div>
          <div className="bg-[#F0FDF4] text-[#249B3E] px-3 py-1.5 rounded-full">
            <span className="text-xs font-bold">{product.discount}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section with Background Image */}
      <section className="relative h-[267px] overflow-hidden">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/7d7ccea8f58c18631669e24406bdd3356086fc03?width=2880"
          alt="Candles hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
      </section>

      {/* Filter Bar */}
      <div className="bg-[#CDAF5B]/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left side - Title and Results */}
            <div className="flex items-center gap-8">
              <h1 className="text-2xl lg:text-3xl font-poppins text-black">Candles</h1>
              <div className="hidden lg:flex items-center gap-4">
                <div className="w-9 h-0 bg-[#9F9F9F]"></div>
                <span className="text-black font-poppins">Showing 1–16 of 32 results</span>
              </div>
            </div>

            {/* Right side - Sort */}
            <div className="relative">
              <div className="flex items-center border border-black/20 bg-white rounded-xl px-3 py-2 min-w-[158px]">
                <span className="text-black/50 text-sm mr-2">Sort By</span>
                <span className="text-black font-bold text-sm flex-1">{sortBy}</span>
                <ChevronDown className="w-6 h-6 text-black/50" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
              {/* Keywords */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedFilters.keywords.map((keyword) => (
                    <div key={keyword} className="flex items-center bg-[#F5F5F5] rounded-lg px-3 py-2 gap-2">
                      <span className="text-black text-sm">{keyword}</span>
                      <button onClick={() => removeKeyword(keyword)}>
                        <X className="w-4 h-4 text-black" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Intensity */}
              <div>
                <div className="space-y-3">
                  {['Soft', 'Medium', 'Strong'].map((intensity) => (
                    <label key={intensity} className="flex items-center gap-3 cursor-pointer">
                      <div className={`w-4 h-4 rounded border ${
                        selectedFilters.intensity.includes(intensity) 
                          ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                          : 'border-gray-400 bg-white'
                      } flex items-center justify-center`}>
                        {selectedFilters.intensity.includes(intensity) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span className="text-black">{intensity}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-black">Label</span>
                  <span className="text-black text-sm">₹0-100</span>
                </div>
                <div className="relative">
                  <div className="h-2 bg-gray-200 rounded-full relative">
                    <div className="absolute left-0 w-4 h-4 bg-[#CDAF5B] rounded-full -mt-1"></div>
                    <div className="absolute right-0 w-4 h-4 bg-[#CDAF5B] rounded-full -mt-1"></div>
                  </div>
                </div>
              </div>

              {/* Color */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Color</h3>
                <div className="space-y-3">
                  {['White', 'Beige', 'Yellow'].map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer">
                      <div className={`w-4 h-4 rounded border ${
                        selectedFilters.colors.includes(color) 
                          ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                          : 'border-gray-400 bg-white'
                      } flex items-center justify-center`}>
                        {selectedFilters.colors.includes(color) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span className="text-black">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fragrance */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Fragrance</h3>
                <div className="space-y-3">
                  {['Woody', 'Fruit', 'Nature'].map((fragrance) => (
                    <label key={fragrance} className="flex items-center gap-3 cursor-pointer">
                      <div className={`w-4 h-4 rounded border ${
                        selectedFilters.fragrances.includes(fragrance) 
                          ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                          : 'border-gray-400 bg-white'
                      } flex items-center justify-center`}>
                        {selectedFilters.fragrances.includes(fragrance) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span className="text-black">{fragrance}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            {/* Filter Tags */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                  <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>

                {/* Filter Tags */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center bg-black text-white px-3 py-2 rounded-lg gap-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">New</span>
                  </div>
                  <div className="bg-[#F5F5F5] text-[#757575] px-3 py-2 rounded-lg">
                    <span className="text-sm">Price ascending</span>
                  </div>
                  <div className="bg-[#F5F5F5] text-[#757575] px-3 py-2 rounded-lg">
                    <span className="text-sm">Price descending</span>
                  </div>
                  <div className="bg-[#F5F5F5] text-[#757575] px-3 py-2 rounded-lg">
                    <span className="text-sm">Rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4">
              <div className="flex items-center gap-4">
                <button className="w-16 h-16 bg-[#CDAF5B] text-white rounded-lg flex items-center justify-center text-xl font-poppins">
                  1
                </button>
                <button className="w-16 h-16 bg-[#F9F1E7] text-black rounded-lg flex items-center justify-center text-xl font-poppins hover:bg-[#CDAF5B] hover:text-white transition-colors">
                  2
                </button>
                <button className="w-16 h-16 bg-[#F9F1E7] text-black rounded-lg flex items-center justify-center text-xl font-poppins hover:bg-[#CDAF5B] hover:text-white transition-colors">
                  3
                </button>
                <button className="px-6 h-16 bg-[#F9F1E7] text-black rounded-lg flex items-center justify-center text-xl font-poppins font-light hover:bg-[#CDAF5B] hover:text-white transition-colors">
                  Next
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CandleProduct;
