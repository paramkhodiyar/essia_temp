import React from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#B88E2F]/50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-lora font-medium text-black mb-4">Essia</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Transforming spaces through the art of luxury aromatherapy and handcrafted candles.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="w-6 h-6 text-black/60 hover:text-black transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-6 h-6 text-black/60 hover:text-black transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-6 h-6 text-black/60 hover:text-black transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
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
                <span>+91 23456 7890</span>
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
  );
};

export default Footer;
