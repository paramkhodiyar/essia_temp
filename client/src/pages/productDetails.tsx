import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, Minus, Plus, ChevronRight, Truck, RotateCcw } from 'lucide-react';
import Navbar from '../components/ui/navbar';
import Footer from '../components/ui/footer';
import { useCart } from '../context/cart-context';
import { useToast } from '../hooks/use-toast';

const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    description: false,
    ingredients: false,
    howToUse: false,
    howWillYouFeel: true, // This one is expanded by default in Figma
  });

  // Mock product data - in a real app, this would be fetched based on the slug
  const productData = {
    id: parseInt(slug || '1'), // Convert slug to number for cart functionality
    breadcrumb: ['Home', 'Shop', 'Candle'],
    title: "Premium scented Candle set of 2",
    price: 599,
    rating: 4.2,
    reviewCount: 32,
    description: "Like the scent of the mountains",
    images: [
      "https://api.builder.io/api/v1/image/assets/TEMP/e85473ea75b29d309b684273fee6550cb21c4392?width=834",
      "https://api.builder.io/api/v1/image/assets/TEMP/51602e030f27d8164102d32184681b43b3b71526?width=288",
      "https://api.builder.io/api/v1/image/assets/TEMP/d324832459fba73b2af804a85110368e4796978c?width=294"
    ],
    sections: {
      description: "Transform your space with our premium scented candle set. Crafted with the finest natural wax and essential oils.",
      ingredients: "Natural soy wax, cotton wick, essential oils blend, natural fragrance.",
      howToUse: "Light the candle and allow it to burn for 2-3 hours. Trim wick to 1/4 inch before each use.",
      howWillYouFeel: "You are like being under a pine tree at the foot of the hill. The smell of earth mixed with rain will cool you."
    },
    shipping: {
      freeShipping: "Free shipping on all orders over ₹ 599",
      delivery: "Delivers in: 3-7 Working Days",
      return: "Shipping & Return"
    }
  };

  // Mock related products
  const relatedProducts = [
    {
      id: 1,
      title: "Premium scented Candle set of 2",
      description: "Best for insomnia and anxiety",
      price: 599,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/532aed044d53885cb56b5231b572c86d3db8b752?width=536"
    },
    {
      id: 2,
      title: "Premium scented Candle set of 2", 
      description: "Best for insomnia and anxiety",
      price: 599,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/d1cfea42319ca7d903d274f7c8bbb00fe291a8dc?width=536"
    },
    {
      id: 3,
      title: "Premium scented Candle set of 2",
      description: "Best for insomnia and anxiety", 
      price: 599,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8302ec9d193eca3d808482b862fe96d8a4a87c84?width=536"
    },
    {
      id: 4,
      title: "Premium scented Candle set of 2",
      description: "Best for insomnia and anxiety",
      price: 599,
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a726809ae34cf782881ed7cad5ef4ded2373e61c?width=536"
    }
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      await addToCart(
        {
          id: productData.id,
          name: productData.title,
          price: String(productData.price),
          image: productData.images[0],
          description: productData.description,
        },
        quantity
      );
      toast({
        title: "Added to Cart",
        description: `${productData.title} has been added to your cart.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-[#F9F1E7] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-base">
            {productData.breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <span className={index === productData.breadcrumb.length - 1 ? "text-black" : "text-[#9F9F9F]"}>
                  {item}
                </span>
                {index < productData.breadcrumb.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-black" />
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Images */}
          <div className="flex lg:flex-row flex-col-reverse gap-4">
            {/* Thumbnail Images */}
            <div className="flex lg:flex-col flex-row lg:space-y-4 lg:space-x-0 space-x-4 lg:w-36">
              {productData.images.slice(1).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${productData.title} ${index + 1}`}
                  className={`w-20 h-20 lg:w-36 lg:h-40 object-cover rounded-lg cursor-pointer transition-all duration-200 flex-shrink-0 ${
                    selectedImage === index + 1 ? 'ring-2 ring-[#B88E2F]' : 'hover:opacity-80'
                  }`}
                  onClick={() => setSelectedImage(index + 1)}
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <img
                src={productData.images[selectedImage]}
                alt={productData.title}
                className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 lg:pl-8">
            {/* Product Header */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-medium text-black leading-tight">
                  {productData.title}
                </h1>
                <div className="flex items-center space-x-4">
                  <Heart className="w-8 h-8 text-[#AEAEAE] hover:text-red-500 cursor-pointer transition-colors" />
                  <Share2 className="w-8 h-8 text-[#AEAEAE] hover:text-black cursor-pointer transition-colors" />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-2xl lg:text-3xl font-oxygen text-[#414141]">
                  ₹ {productData.price}
                </span>
                <div className="w-px h-6 bg-black"></div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-current text-[#A6A6A6]"
                        viewBox="0 0 17 18"
                      >
                        <path d="M8.63067 2.95943C8.37213 2.51385 7.72867 2.51385 7.47012 2.95943L5.64928 6.0974C5.52156 6.31751 5.3008 6.46772 5.04917 6.50572L1.6368 7.02112C1.06366 7.10769 0.862624 7.83132 1.30897 8.20111L3.85105 10.3072C4.08636 10.5022 4.197 10.8097 4.13984 11.1098L3.47487 14.6019C3.36976 15.154 3.94927 15.5829 4.4465 15.3211L7.65968 13.6292C7.90424 13.5004 8.19655 13.5004 8.44111 13.6292L11.6543 15.3211C12.1515 15.5829 12.731 15.154 12.6259 14.6019L11.9609 11.1098C11.9038 10.8097 12.0144 10.5022 12.2497 10.3072L14.7918 8.20111C15.2382 7.83132 15.0371 7.10769 14.464 7.02112L11.0516 6.50572C10.8 6.46772 10.5792 6.31751 10.4515 6.0974L8.63067 2.95943Z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-[#414141]">( {productData.reviewCount} review )</span>
                </div>
              </div>

              <p className="text-base lg:text-lg text-[#414141] font-oxygen leading-relaxed">
                {productData.description}
              </p>
            </div>

            <hr className="border-[#DDD]" />

            {/* Quantity and Actions */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-[#D7D7D7] rounded-lg">
                  <button
                    onClick={decrementQuantity}
                    className="p-3 hover:bg-gray-50 transition-colors"
                  >
                    <Minus className="w-6 h-6 text-[#414141]" />
                  </button>
                  <span className="px-4 py-3 text-lg font-oxygen font-bold text-[#414141] min-w-[40px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQuantity}
                    className="p-3 hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="w-6 h-6 text-[#414141]" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 px-6 py-4 bg-[#1C2B30] text-white rounded-xl text-base font-inter hover:bg-[#1C2B30]/90 transition-colors">
                  Buy Now
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  className="flex-1 px-6 py-4 border border-[#47301D] text-black rounded-xl text-base font-inter hover:bg-[#47301D]/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            </div>

            <hr className="border-[#DDD]" />

            {/* Expandable Sections */}
            <div className="space-y-1">
              {Object.entries({
                description: 'Description',
                ingredients: 'Ingredients', 
                howToUse: 'How to Use?',
                howWillYouFeel: 'How will you feel?'
              }).map(([key, title]) => (
                <div key={key} className="border-b border-[#DDD] last:border-b-0">
                  <button
                    onClick={() => toggleSection(key)}
                    className="w-full flex items-center justify-between py-6 text-left"
                  >
                    <span className="text-xl lg:text-2xl text-[#696969] font-poppins font-medium">
                      {title}
                    </span>
                    {expandedSections[key] ? (
                      <Minus className="w-8 h-8 text-black" />
                    ) : (
                      <Plus className="w-8 h-8 text-black/50" />
                    )}
                  </button>
                  {expandedSections[key] && (
                    <div className="pb-6">
                      <p className="text-base text-[#414141] font-oxygen leading-relaxed">
                        {productData.sections[key as keyof typeof productData.sections]}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <hr className="border-[#DDD]" />

            {/* Shipping Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-5">
                <Truck className="w-6 h-6 text-[#B9B9B9]" />
                <span className="text-sm text-[#424242]">{productData.shipping.freeShipping}</span>
              </div>
              <div className="flex items-center space-x-5">
                <RotateCcw className="w-6 h-6 text-[#B9B9B9]" />
                <span className="text-sm text-[#424242]">
                  {productData.shipping.delivery}{' '}
                  <span className="underline cursor-pointer hover:text-black">
                    {productData.shipping.return}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like Section */}
        <section className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-inter text-black">You May Also Like</h2>
            <Link 
              to="/candles"
              className="px-6 py-2 border border-[#B88E2F] text-[#B88E2F] rounded-xl text-base font-poppins font-semibold hover:bg-[#B88E2F] hover:text-white transition-colors"
            >
              View More
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {relatedProducts.map((product) => (
              <Link 
                key={product.id}
                to={`/product/${product.id}`}
                className="group cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-sm font-inter text-black tracking-wide">PRODUCT</span>
                    <h3 className="text-base lg:text-lg font-inter font-medium text-black leading-tight group-hover:text-[#B88E2F] transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm font-inter text-black">{product.description}</p>
                    <p className="text-lg lg:text-xl font-inter font-medium text-black">Rs {product.price}</p>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      // Add to cart functionality would go here
                      console.log(`Added product ${product.id} to cart`);
                    }}
                    className="w-full py-4 border border-[#47301D] text-black rounded-xl text-base font-inter hover:bg-[#47301D]/5 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;
