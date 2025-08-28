import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useCart } from '../context/cart-context';
import { useToast } from '../hooks/use-toast';
import { Minus, Plus, X, Truck, Tag } from 'lucide-react';
import Navbar from '../components/ui/navbar';
import Footer from '../components/ui/footer';

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, isLoading } = useCart();
  const { toast } = useToast();
  const [updatingItems, setUpdatingItems] = useState<Set<number>>(new Set());
  const [couponCode, setCouponCode] = useState('');

  const handleQuantityChange = async (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setUpdatingItems(prev => new Set([...Array.from(prev), cartItemId]));
    try {
      await updateQuantity(cartItemId, newQuantity);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update quantity. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUpdatingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(cartItemId);
        return newSet;
      });
    }
  };

  const handleRemoveItem = async (cartItemId: number, productName: string) => {
    try {
      await removeFromCart(cartItemId);
      toast({
        title: "Item Removed",
        description: `${productName} has been removed from your cart.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item. Please try again.",
        variant: "destructive",
      });
    }
  };

  const calculateDiscount = () => {
    return 200; // Static discount for now
  };

  const platformFee = 30;
  const discount = calculateDiscount();
  const subtotal = cartTotal;
  const deliveryCharges = 0;
  const totalAmount = subtotal + platformFee - discount + deliveryCharges;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-6 flex space-x-4 border">
                  <div className="h-24 w-24 bg-gray-200 rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h1 className="text-2xl font-['GFS_Didot'] mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Not ready to checkout? Continue Shopping
            </p>
            <Link to="/candles">
              <Button className="bg-[#B88E2F] hover:bg-[#B88E2F]/90 text-white px-8 py-3">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <h1 className="text-2xl font-['GFS_Didot'] mb-8">
          My Cart({cartItems.length} Item{cartItems.length !== 1 ? 's' : ''})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Cart Items and Address */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <div className="border border-black/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-black/80 font-inter text-base font-semibold">
                      Deliver to: <span className="font-bold">Martin, 100001</span>
                    </span>
                    <span className="bg-[#7E6A52]/20 text-black text-xs px-2 py-1 rounded">
                      HOME
                    </span>
                  </div>
                  <p className="text-black/50 text-sm">Level 5 05 Favian Parkway, East Macie</p>
                </div>
                <Button 
                  variant="outline" 
                  className="border-black/30 text-[#47301D]/80 hover:bg-gray-50"
                  size="sm"
                >
                  Change
                </Button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="border border-black/20 rounded-xl p-4">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <img
                      src={item.product.image || "https://api.builder.io/api/v1/image/assets/TEMP/94d0ae7714f4a8009bec6bba4d1f7b6c9b2159dd?width=350"}
                      alt={item.product.name}
                      className="w-44 h-40 rounded-xl object-cover"
                    />

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-inter text-black/80 mb-1">
                          {item.product.name}
                        </h3>
                        <button
                          onClick={() => handleRemoveItem(item.id, item.product.name)}
                          className="text-black hover:text-red-600 transition-colors"
                        >
                          <X className="w-6 h-6" />
                        </button>
                      </div>
                      
                      <p className="text-sm text-black/50 mb-1">
                        {item.product.description || "Premium scented Candle set of 2"}
                      </p>
                      <p className="text-sm text-black/50 mb-4">
                        Seller: Woozy Aroma
                      </p>

                      {/* Delivery Info */}
                      <div className="flex items-center gap-2 mb-4">
                        <Truck className="w-6 h-6 text-black/50" />
                        <span className="text-sm text-black/50">
                          Delivery by <span className="font-bold text-black/80">26 Aug</span>
                        </span>
                      </div>

                      {/* Bottom Section */}
                      <div className="flex items-center justify-between">
                        {/* Quantity */}
                        <div className="flex items-center bg-[#7E6A52]/20 rounded-lg px-3 py-1">
                          <span className="text-sm">Qty: {item.quantity}</span>
                          <div className="ml-2 flex flex-col">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={updatingItems.has(item.id)}
                              className="text-xs hover:text-[#B88E2F] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1 || updatingItems.has(item.id)}
                              className="text-xs hover:text-[#B88E2F] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Price and Savings */}
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg font-bold text-[#414141] font-oxygen">
                              ₹ {(parseFloat(item.product.price) * item.quantity).toFixed(0)}
                            </span>
                            <span className="text-[#B0B0B0] line-through font-poppins">
                              ₹ 899
                            </span>
                          </div>
                          <p className="text-xs text-[#249B3E]">Yay! You saved ₹ 300</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <p className="text-black/80 font-['Public_Sans']">
              Not ready to checkout?{' '}
              <Link to="/candles" className="text-[#B88E2F] hover:underline">
                Continue Shopping
              </Link>
            </p>
          </div>

          {/* Right Side - Summary and Coupons */}
          <div className="space-y-6">
            {/* Offers & Coupons */}
            <div className="border border-black/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Tag className="w-6 h-6 text-[#249B3E]" />
                <div>
                  <h3 className="text-lg font-medium text-black/80 font-inter">
                    Offers & Coupons
                  </h3>
                  <p className="text-sm text-black/80">Apply Coupon/ Gift Card</p>
                  <p className="text-xs text-black/50">Crazy deals and other amazing offers</p>
                </div>
              </div>
              
              <div className="flex">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-4 py-3 border border-black/50 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
                />
                <Button 
                  className="bg-transparent border border-l-0 border-black/50 text-[#47301D]/80 hover:bg-gray-50 rounded-l-none px-6"
                  variant="outline"
                >
                  APPLY
                </Button>
              </div>
            </div>

            {/* Price Summary */}
            <div className="border border-black/20 rounded-xl p-6">
              <h3 className="text-lg font-medium text-black/80 font-inter mb-6">
                Price Summary
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-black/80">
                  <span>Price</span>
                  <span className="font-oxygen text-[#414141]">₹ {subtotal.toFixed(0)}</span>
                </div>
                
                <div className="flex justify-between text-black/80">
                  <span>Platform Fee</span>
                  <span className="font-oxygen text-[#414141]">₹ {platformFee}</span>
                </div>
                
                <div className="flex justify-between text-black/80">
                  <span>Discount</span>
                  <div className="flex items-center gap-2">
                    <Minus className="w-6 h-6 text-[#249B3E]" />
                    <span className="font-oxygen text-[#249B3E]">₹ {discount}</span>
                  </div>
                </div>
                
                <div className="flex justify-between text-black/80">
                  <span>Delivery Charges</span>
                  <span className="font-oxygen text-[#414141]">₹ {deliveryCharges}</span>
                </div>
                
                <hr className="border-black/20" />
                
                <div className="flex justify-between text-black/80 text-lg">
                  <span>Total Amount</span>
                  <span className="font-oxygen text-[#414141]">₹ {totalAmount.toFixed(0)}</span>
                </div>
              </div>

              <Button 
                className="w-full bg-[#282828] hover:bg-[#282828]/90 text-white mt-8 py-4 text-lg font-bold font-oxygen rounded-lg"
                asChild
              >
                <Link to="/checkout">
                  Proceed
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* People also Buy Section */}
        <div className="mt-16 bg-[#F5F5F5] rounded-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-['GFS_Didot']">People also Buy</h2>
            <Link to="/candles">
              <Button 
                variant="outline" 
                className="border-[#B88E2F] text-[#B88E2F] hover:bg-[#B88E2F] hover:text-white"
              >
                View More
              </Button>
            </Link>
          </div>
          
          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/45b108298bd118ba3ff48d108297ec0ea1948030?width=538"
                  alt="Cold Brew Coffee Scented Wax Candle"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex gap-1 mb-2">
                    <span className="bg-[#CDAF5B] text-white text-xs px-2 py-1 rounded-full">
                      Gourmand
                    </span>
                  </div>
                  <h3 className="text-lg font-medium mb-2 line-clamp-2">
                    Cold Brew Coffee Scented Wax Candle
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold">₹ 599</span>
                      <span className="text-[#B0B0B0] line-through text-sm">₹ 899</span>
                    </div>
                    <span className="bg-[#F0FDF4] text-[#249B3E] text-sm font-bold px-2 py-1 rounded-full">
                      20% off
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
