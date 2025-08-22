// import "./global.css";

import { Toaster } from "./components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "./pages/contact";
import ContactTest from "./pages/contacttest";
import CandleProduct from "./pages/CandleProduct";
import Essence from "./pages/Essence";

import NotFound from "./pages/NotFound";
import Aesthetics from "./pages/Aesthetics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Essence />} />
          <Route path="/aesthetics" element={<Aesthetics />} />
          <Route path="/categories" element={<CandleProduct />} />
          <Route path="/contact" element={<ContactTest />} />
          {/* Add other routes here */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);
export default App;
// createRoot(document.getElementById("root")!).render(<App />);
