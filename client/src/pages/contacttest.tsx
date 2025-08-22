import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Search, ShoppingCart, User } from 'lucide-react';
import abouthero from '../media/abouthero.jpg';
import Footer from '../components/ui/footer';
import Navbar from '@/components/ui/navbar';

export default function ContactTest() {
  const [email, setEmail] = useState('');
  return (
    <div className="min-h-screen bg-white">

      <Navbar />
      
      <section className="relative">
        <div className="w-full h-[400px] md:h-[500px] lg:h-[600px]">
          <img 
            src={abouthero}
            alt="Luxury candles with golden lids creating warm ambiance"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">

        
        </section>
      <Footer />
    </div>
  );
}
