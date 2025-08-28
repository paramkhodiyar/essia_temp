// import "./global.css";

import { Toaster } from "./components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/cart-context";
import Contact from "./pages/contact";
import CandleProduct from "./pages/CandleProduct";
import DiffuserProduct from "./pages/DiffuserProduct";
import MistSpray from "./pages/MistSpray";
import Essence from "./pages/Essence";
import NotFound from "./pages/NotFound";
import Aesthetics from "./pages/Aesthetics";
import Blog from "./pages/blog";
import BlogDetails from "./pages/blogDetails";
import ProductDetails from "./pages/productDetails";
import AromaOils from "./pages/AromaOils";
import GiftSets from "./pages/GifstSets";
import HerbSatchet from "./pages/HerbSatchet";
import Cart from "./pages/cart";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Essence />} />
            <Route path="/aesthetics" element={<Aesthetics />} />
            <Route path="/candles" element={<CandleProduct />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path = "/mists" element = {<MistSpray />} />
            <Route path="/diffusers" element={<DiffuserProduct />} />
            <Route path="/aroma-oils" element={<AromaOils />} />
            <Route path="/gift-sets" element={<GiftSets />} />
            <Route path="/herb-satchets" element={<HerbSatchet />} />
            {/* Add other routes here */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);
export default App;
// createRoot(document.getElementById("root")!).render(<App />);
