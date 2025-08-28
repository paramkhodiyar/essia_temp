import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, X, Check } from 'lucide-react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';

interface Product {
  id: number;
  image: string;
  category: string;
  title: string;
  price: number;
  originalPrice: number;
  discount: string;
  intensity: 'Soft' | 'Medium' | 'Strong';
  color: 'White' | 'Beige' | 'Yellow' | 'Brown';
  fragrance: 'Woody' | 'Fruit' | 'Nature';
  keywords: string[];
  rating: number;
  isNew: boolean;
}

interface Filters {
  keywords: string[];
  intensity: string[];
  colors: string[];
  fragrances: string[];
  priceRange: [number, number];
}

type SortOption = 'None' | 'Popular' | 'Price: Low to High' | 'Price: High to Low' | 'Rating' | 'Newest';

const CandleProduct: React.FC = () => {
  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    keywords: [],
    intensity: [],
    colors: [],
    fragrances: [],
    priceRange: [0, 1500]
  });

  const [sortBy, setSortBy] = useState<SortOption>('None');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false);

  // Extended mock products with proper filter attributes
  const allProducts: Product[] = [
    {
      id: 1,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/7b4f0e7a9e6367ae1951d94d00c5aea37774cf4b?width=538",
      category: "Gourmand",
      title: "Cold Brew Coffee Scented Wax Candle",
      price: 599,
      originalPrice: 899,
      discount: "20% off",
      intensity: "Strong",
      color: "Brown",
      fragrance: "Woody",
      keywords: ["Coffee", "Strong", "Woody"],
      rating: 4.5,
      isNew: false
    },
    {
      id: 2,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/bab1c215fb92fac2d69a2dfb3de8655100af7994?width=538",
      category: "Floral",
      title: "Spring Blossom Vanilla Candle",
      price: 699,
      originalPrice: 999,
      discount: "30% off",
      intensity: "Medium",
      color: "Yellow",
      fragrance: "Nature",
      keywords: ["Spring", "Vanilla", "Blossom"],
      rating: 4.8,
      isNew: true
    },
    {
      id: 3,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/63f7fcc074b3e73722e73137b7649fcb9048af92?width=538",
      category: "Citrus",
      title: "Lemon Zest Fresh Candle",
      price: 549,
      originalPrice: 799,
      discount: "25% off",
      intensity: "Soft",
      color: "Yellow",
      fragrance: "Fruit",
      keywords: ["Citrus", "Fresh", "Lemon"],
      rating: 4.2,
      isNew: false
    },
    {
      id: 4,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/d6cf8e853d7a23bca1835492c9b61cf10193eab7?width=538",
      category: "Woody",
      title: "Sandalwood & Cedar Candle",
      price: 799,
      originalPrice: 1199,
      discount: "35% off",
      intensity: "Strong",
      color: "Beige",
      fragrance: "Woody",
      keywords: ["Sandalwood", "Cedar", "Strongsmell"],
      rating: 4.7,
      isNew: true
    },
    {
      id: 5,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/91e66f648ac8f321f39834df2065104ad585f171?width=538",
      category: "Vanilla",
      title: "Pure White Vanilla Bean Candle",
      price: 649,
      originalPrice: 899,
      discount: "28% off",
      intensity: "Medium",
      color: "White",
      fragrance: "Nature",
      keywords: ["Vanilla", "Pure", "White"],
      rating: 4.6,
      isNew: false
    },
    {
      id: 6,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c54eb3166c18b022092197954fdbd8a37eaf953e?width=538",
      category: "Tropical",
      title: "Mango Coconut Paradise Candle",
      price: 599,
      originalPrice: 899,
      discount: "33% off",
      intensity: "Medium",
      color: "Yellow",
      fragrance: "Fruit",
      keywords: ["Mango", "Coconut", "Tropical"],
      rating: 4.4,
      isNew: false
    },
    {
      id: 7,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8106e474d02d37a5c4fce1181e57c324e8733da4?width=538",
      category: "Lavender",
      title: "Relaxing Lavender Dream Candle",
      price: 699,
      originalPrice: 999,
      discount: "30% off",
      intensity: "Soft",
      color: "White",
      fragrance: "Nature",
      keywords: ["Lavender", "Relaxing", "Dream"],
      rating: 4.9,
      isNew: true
    },
    {
      id: 8,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/61559ebe8dbab37f4dab8ac6875c322d6e32a4d0?width=538",
      category: "Spice",
      title: "Cinnamon Apple Pie Candle",
      price: 649,
      originalPrice: 899,
      discount: "28% off",
      intensity: "Strong",
      color: "Beige",
      fragrance: "Fruit",
      keywords: ["Cinnamon", "Apple", "Spice"],
      rating: 4.3,
      isNew: false
    },
    {
      id: 9,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/724c6b0524066ed7a2133627c9b748598ed37dc0?width=538",
      category: "Ocean",
      title: "Sea Breeze Marine Candle",
      price: 599,
      originalPrice: 799,
      discount: "25% off",
      intensity: "Medium",
      color: "White",
      fragrance: "Nature",
      keywords: ["Sea", "Marine", "Fresh"],
      rating: 4.1,
      isNew: false
    },
    {
      id: 10,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/7b4f0e7a9e6367ae1951d94d00c5aea37774cf4b?width=538",
      category: "Rose",
      title: "Premium Rose Garden Candle",
      price: 850,
      originalPrice: 1200,
      discount: "29% off",
      intensity: "Medium",
      color: "White",
      fragrance: "Nature",
      keywords: ["Rose", "Garden", "Premium"],
      rating: 4.8,
      isNew: true
    },
    {
      id: 11,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/bab1c215fb92fac2d69a2dfb3de8655100af7994?width=538",
      category: "Mint",
      title: "Fresh Mint Eucalyptus Candle",
      price: 599,
      originalPrice: 799,
      discount: "25% off",
      intensity: "Soft",
      color: "White",
      fragrance: "Nature",
      keywords: ["Mint", "Eucalyptus", "Fresh"],
      rating: 4.3,
      isNew: false
    },
    {
      id: 12,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/63f7fcc074b3e73722e73137b7649fcb9048af92?width=538",
      category: "Chocolate",
      title: "Rich Dark Chocolate Candle",
      price: 749,
      originalPrice: 999,
      discount: "25% off",
      intensity: "Strong",
      color: "Brown",
      fragrance: "Woody",
      keywords: ["Chocolate", "Rich", "Dark"],
      rating: 4.6,
      isNew: false
    }
  ];

  const sortOptions: SortOption[] = ['Popular', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Newest'];
  const intensityOptions: Array<'Soft' | 'Medium' | 'Strong'> = ['Soft', 'Medium', 'Strong'];
  const colorOptions: Array<'White' | 'Beige' | 'Yellow' | 'Brown'> = ['White', 'Beige', 'Yellow', 'Brown'];
  const fragranceOptions: Array<'Woody' | 'Fruit' | 'Nature'> = ['Woody', 'Fruit', 'Nature'];
  
  const hasActiveFilters = useMemo(() => {
    return (
      searchQuery.trim() !== '' ||
      selectedFilters.keywords.length > 0 ||
      selectedFilters.intensity.length > 0 ||
      selectedFilters.colors.length > 0 ||
      selectedFilters.fragrances.length > 0 ||
      selectedFilters.priceRange[0] > 0 ||
      selectedFilters.priceRange[1] < 1500
    );
  }, [selectedFilters, searchQuery]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...allProducts];

    // If no filters are active, show all products
    if (!hasActiveFilters) {
      // Only apply sorting when no filters are active
      switch (sortBy) {
        case 'Price: Low to High':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'Price: High to Low':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'Rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'Newest':
          filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
          break;
        case 'Popular':
        default:
          filtered.sort((a, b) => b.rating - a.rating);
          break;
      }
      return filtered;
    }

    // Apply filters when they are active
    filtered = allProducts.filter(product => {
      // Search query filter
      if (searchQuery && searchQuery.trim() !== '') {
        const searchLower = searchQuery.toLowerCase().trim();
        const matchesSearch = 
          product.title.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.keywords.some(keyword => keyword.toLowerCase().includes(searchLower)) ||
          product.fragrance.toLowerCase().includes(searchLower) ||
          product.intensity.toLowerCase().includes(searchLower) ||
          product.color.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Keywords filter
      if (selectedFilters.keywords.length > 0) {
        const hasKeyword = selectedFilters.keywords.some(keyword => 
          product.keywords.some(pk => pk.toLowerCase().includes(keyword.toLowerCase())) ||
          product.title.toLowerCase().includes(keyword.toLowerCase()) ||
          product.category.toLowerCase().includes(keyword.toLowerCase())
        );
        if (!hasKeyword) return false;
      }

      // Intensity filter
      if (selectedFilters.intensity.length > 0) {
        if (!selectedFilters.intensity.includes(product.intensity)) return false;
      }

      // Color filter
      if (selectedFilters.colors.length > 0) {
        if (!selectedFilters.colors.includes(product.color)) return false;
      }

      // Fragrance filter
      if (selectedFilters.fragrances.length > 0) {
        if (!selectedFilters.fragrances.includes(product.fragrance)) return false;
      }

      // Price range filter
      if (product.price < selectedFilters.priceRange[0] || product.price > selectedFilters.priceRange[1]) {
        return false;
      }

      return true;
    });

    // Sort filtered products
    switch (sortBy) {
      case 'Price: Low to High':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'Rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'Newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'Popular':
      default:
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }

    return filtered;
  }, [selectedFilters, sortBy, searchQuery, hasActiveFilters]);

  const removeKeyword = (keyword: string): void => {
    setSelectedFilters(prev => ({
      ...prev,
      keywords: prev.keywords.filter(k => k !== keyword)
    }));
  };

  const toggleFilter = (category: keyof Omit<Filters, 'priceRange'>, value: string): void => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const handleSortChange = (newSort: SortOption): void => {
    setSortBy(newSort);
    setShowSortDropdown(false);
  };

  const clearAllFilters = (): void => {
    setSelectedFilters({
      keywords: [],
      intensity: [],
      colors: [],
      fragrances: [],
      priceRange: [0, 1500]
    });
    setSearchQuery('');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  interface ProductCardProps {
    product: Product;
  }

  const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
    <Link
      to={`/product/${product.id}`}
      className="block bg-white rounded-xl border border-gray-300 overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
    >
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
        {product.isNew && (
          <div className="absolute top-4 right-4">
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              New
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-black opacity-60 mb-5 line-clamp-2 hover:text-[#B88E2F] transition-colors">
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
    </Link>
  );

  const productsToShow = filteredAndSortedProducts.slice((currentPage - 1) * 9, currentPage * 9);
  const totalPages = Math.ceil(filteredAndSortedProducts.length / 9);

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
                <div className="w-9 h-0.5 bg-[#9F9F9F]"></div>
                <span className="text-black font-poppins">
                  Showing {productsToShow.length > 0 ? ((currentPage - 1) * 9 + 1) : 0}–{Math.min(currentPage * 9, filteredAndSortedProducts.length)} of {filteredAndSortedProducts.length} results
                </span>
              </div>
            </div>

            {/* Right side - Sort */}
            <div className="relative">
              <div 
                className="flex items-center border border-black/20 bg-white rounded-xl px-3 py-2 min-w-[158px] cursor-pointer"
                onClick={() => setShowSortDropdown(!showSortDropdown)}
              >
                <span className="text-black/50 text-sm mr-2">Sort By</span>
                <span className="text-black font-bold text-sm flex-1">{sortBy}</span>
                <ChevronDown className="w-6 h-6 text-black/50" />
              </div>
              {showSortDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
                  {sortOptions.map((option) => (
                    <div
                      key={option}
                      className={`px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm ${
                        sortBy === option ? 'bg-[#CDAF5B]/20 text-[#CDAF5B] font-medium' : ''
                      }`}
                      onClick={() => handleSortChange(option)}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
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
              {/* Clear Filters Button */}
              {hasActiveFilters && (
                <div className="pb-4 border-b border-gray-200">
                  <button
                    onClick={clearAllFilters}
                    className="w-full px-4 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}

              {/* Keywords */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Keywords</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {selectedFilters.keywords.map((keyword) => (
                    <div key={keyword} className="flex items-center bg-[#F5F5F5] rounded-lg px-3 py-2 gap-2">
                      <span className="text-black text-sm">{keyword}</span>
                      <button 
                        onClick={() => removeKeyword(keyword)}
                        className="hover:bg-gray-200 rounded-full p-0.5"
                      >
                        <X className="w-4 h-4 text-black" />
                      </button>
                    </div>
                  ))}
                </div>
                {selectedFilters.keywords.length === 0 && (
                  <p className="text-gray-500 text-sm italic">No keywords selected</p>
                )}
              </div>

              {/* Intensity */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Intensity</h3>
                <div className="space-y-3">
                  {intensityOptions.map((intensity) => (
                    <label key={intensity} className="flex items-center gap-3 cursor-pointer group">
                      <div 
                        className={`w-4 h-4 rounded border transition-colors ${
                          selectedFilters.intensity.includes(intensity) 
                            ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                            : 'border-gray-400 bg-white group-hover:border-[#CDAF5B]'
                        } flex items-center justify-center`}
                        onClick={() => toggleFilter('intensity', intensity)}
                      >
                        {selectedFilters.intensity.includes(intensity) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span 
                        className="text-black hover:text-[#CDAF5B] cursor-pointer"
                        onClick={() => toggleFilter('intensity', intensity)}
                      >
                        {intensity}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-black font-medium">Price Range</span>
                  <span className="text-black text-sm">₹{selectedFilters.priceRange[0]}-₹{selectedFilters.priceRange[1]}</span>
                </div>
                <div className="relative">
                  <div className="h-2 bg-gray-200 rounded-full relative">
                    <div className="absolute left-0 w-4 h-4 bg-[#CDAF5B] rounded-full -mt-1 cursor-pointer"></div>
                    <div className="absolute right-0 w-4 h-4 bg-[#CDAF5B] rounded-full -mt-1 cursor-pointer"></div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>₹0</span>
                  <span>₹1500</span>
                </div>
              </div>

              {/* Color */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Color</h3>
                <div className="space-y-3">
                  {colorOptions.map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer group">
                      <div 
                        className={`w-4 h-4 rounded border transition-colors ${
                          selectedFilters.colors.includes(color) 
                            ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                            : 'border-gray-400 bg-white group-hover:border-[#CDAF5B]'
                        } flex items-center justify-center`}
                        onClick={() => toggleFilter('colors', color)}
                      >
                        {selectedFilters.colors.includes(color) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span 
                        className="text-black hover:text-[#CDAF5B] cursor-pointer"
                        onClick={() => toggleFilter('colors', color)}
                      >
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fragrance */}
              <div>
                <h3 className="text-base font-medium text-black mb-3">Fragrance</h3>
                <div className="space-y-3">
                  {fragranceOptions.map((fragrance) => (
                    <label key={fragrance} className="flex items-center gap-3 cursor-pointer group">
                      <div 
                        className={`w-4 h-4 rounded border transition-colors ${
                          selectedFilters.fragrances.includes(fragrance) 
                            ? 'bg-[#CDAF5B] border-[#CDAF5B]' 
                            : 'border-gray-400 bg-white group-hover:border-[#CDAF5B]'
                        } flex items-center justify-center`}
                        onClick={() => toggleFilter('fragrances', fragrance)}
                      >
                        {selectedFilters.fragrances.includes(fragrance) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2} />
                        )}
                      </div>
                      <span 
                        className="text-black hover:text-[#CDAF5B] cursor-pointer"
                        onClick={() => toggleFilter('fragrances', fragrance)}
                      >
                        {fragrance}
                      </span>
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
                    placeholder="Search candles..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                  <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-10 top-1/2 transform -translate-y-1/2 hover:bg-gray-100 rounded-full p-1"
                    >
                      <X className="w-3 h-3 text-gray-400" />
                    </button>
                  )}
                </div>

                {/* Filter Tags */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className={`flex items-center px-3 py-2 rounded-lg gap-2 cursor-pointer transition-colors ${
                    sortBy === 'Newest' ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#757575] hover:bg-gray-200'
                  }`} onClick={() => handleSortChange('Newest')}>
                    {sortBy === 'Newest' && <Check className="w-4 h-4" />}
                    <span className="text-sm">New</span>
                  </div>
                  <div className={`px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    sortBy === 'Price: Low to High' ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#757575] hover:bg-gray-200'
                  }`} onClick={() => handleSortChange('Price: Low to High')}>
                    <span className="text-sm">Price ascending</span>
                  </div>
                  <div className={`px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    sortBy === 'Price: High to Low' ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#757575] hover:bg-gray-200'
                  }`} onClick={() => handleSortChange('Price: High to Low')}>
                    <span className="text-sm">Price descending</span>
                  </div>
                  <div className={`px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    sortBy === 'Rating' ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#757575] hover:bg-gray-200'
                  }`} onClick={() => handleSortChange('Rating')}>
                    <span className="text-sm">Rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {productsToShow.length > 0 ? (
                productsToShow.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="max-w-md mx-auto">
                    <div className="mb-4">
                      <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    </div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
                    <p className="text-gray-500 mb-4">
                      {searchQuery ? 
                        `No candles match your search "${searchQuery}". Try different keywords or clear your filters.` :
                        "No products match your current filters. Try adjusting your criteria."
                      }
                    </p>
                    {hasActiveFilters && (
                      <button
                        onClick={clearAllFilters}
                        className="px-6 py-2 bg-[#CDAF5B] text-white rounded-lg hover:bg-[#CDAF5B]/90 transition-colors"
                      >
                        Clear All Filters
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredAndSortedProducts.length > 0 && totalPages > 1 && (
              <div className="flex justify-center items-center gap-4">
                <div className="flex items-center gap-4">
                  {/* Previous Button */}
                  {currentPage > 1 && (
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="px-6 h-16 bg-[#F9F1E7] text-black rounded-lg flex items-center justify-center text-xl font-poppins font-light hover:bg-[#CDAF5B] hover:text-white transition-colors"
                    >
                      Prev
                    </button>
                  )}
                  
                  {/* Page Numbers */}
                  {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-16 h-16 rounded-lg flex items-center justify-center text-xl font-poppins transition-colors ${
                          currentPage === pageNum
                            ? 'bg-[#CDAF5B] text-white'
                            : 'bg-[#F9F1E7] text-black hover:bg-[#CDAF5B] hover:text-white'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {/* Next Button */}
                  {currentPage < totalPages && (
                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="px-6 h-16 bg-[#F9F1E7] text-black rounded-lg flex items-center justify-center text-xl font-poppins font-light hover:bg-[#CDAF5B] hover:text-white transition-colors"
                    >
                      Next
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Show simple pagination for single page */}
            {filteredAndSortedProducts.length > 0 && totalPages === 1 && (
              <div className="flex justify-center items-center gap-4">
                <div className="flex items-center gap-4">
                  <button className="w-16 h-16 bg-[#CDAF5B] text-white rounded-lg flex items-center justify-center text-xl font-poppins">
                    1
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CandleProduct;
