import React from "react";
import Navbar from "../components/ui/navbar";
import Footer from "../components/ui/footer";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[427px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://api.builder.io/api/v1/image/assets/TEMP/307aeff18494242c744473c5a633f6763aaa555d?width=2880)",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10">
          <h1 className="font-playfair text-[42px] font-bold text-white leading-[72px] text-center">
            Contact Us
          </h1>
        </div>
      </div>

      {/* Contact Form and Info Section */}
      <div className="max-w-[1130px] mx-auto px-4 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-24">
          {/* Contact Form */}
          <div className="flex-1 max-w-[483px]">
            <div className="space-y-8">
              {/* Name Field */}
              <div className="space-y-3">
                <label className="text-[#414141] text-lg font-inter leading-[31px]">
                  Your Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full h-[50px] px-[18px] py-[9px] border border-black/20 rounded-xl text-lg placeholder:text-[#414141]/50 font-inter focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-3">
                <label className="text-[#414141] text-lg font-inter leading-[31px]">
                  Your Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full h-[50px] px-[18px] py-[9px] border border-black/20 rounded-xl text-lg placeholder:text-[#414141]/50 font-inter focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Subject Field */}
              <div className="space-y-3">
                <label className="text-[#414141] text-lg font-inter leading-[31px]">
                  Subject
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full h-[50px] px-[18px] py-[9px] border border-black/20 rounded-xl text-lg placeholder:text-[#414141]/50 font-inter focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-3">
                <label className="text-[#414141] text-lg font-inter leading-[31px]">
                  Your Message
                </label>
                <div className="relative">
                  <textarea
                    placeholder="Type your message here"
                    rows={6}
                    className="w-full min-h-[160px] px-[18px] py-[9px] border border-black/20 rounded-xl text-lg placeholder:text-[#414141]/50 font-inter resize-none focus:outline-none focus:ring-2 focus:ring-[#CDAF5B] focus:border-transparent"
                  />
                </div>
              </div>

              <button type="submit" className="mt-4 w-full max-w-sm bg-[#CDAF5B] text-white font-medium py-3 rounded-lg hover:bg-[#b8984f] transition-colors shadow-md" >
                Send Message
              </button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex-1 max-w-[554px] space-y-10">
            {/* Header */}
            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-[#CDAF5B] font-playfair text-lg italic font-medium leading-[30px]">
                  Contact Us
                </p>
                <h2 className="text-black font-playfair text-[32px] font-medium leading-[30px]">
                  Get in Touch
                </h2>
              </div>
              <p className="text-[#414141] font-inter text-base leading-[27px]">
                Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magn.
                Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magn.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-4">
              {/* Call Us */}
              <div className="flex items-center gap-[22px]">
                <div className="w-[42px] h-[42px] flex-shrink-0">
                  <Phone
                    className="w-full h-full text-[#CDAF5B]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="space-y-[7px]">
                  <p className="text-black font-inter text-base leading-normal">
                    Call Us
                  </p>
                  <p className="text-black/60 font-inter text-base font-light leading-normal">
                    +91234567890
                  </p>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-center gap-[22px]">
                <div className="w-[42px] h-[42px] flex-shrink-0">
                  <Mail
                    className="w-full h-full text-[#CDAF5B]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="space-y-[7px]">
                  <p className="text-black font-inter text-base leading-normal">
                    Email Us
                  </p>
                  <p className="text-black/60 font-inter text-base font-light leading-normal">
                    essia@gmail.com
                  </p>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-center gap-[22px]">
                <div className="w-[42px] h-[42px] flex-shrink-0">
                  <Globe
                    className="w-full h-full text-[#CDAF5B]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="space-y-[7px]">
                  <p className="text-black font-inter text-base leading-normal">
                    Website
                  </p>
                  <p className="text-black/60 font-inter text-base font-light leading-normal">
                    www.essia.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-[22px]">
                <div className="w-[42px] h-[42px] flex-shrink-0">
                  <MapPin
                    className="w-full h-full text-[#CDAF5B]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="space-y-[7px]">
                  <p className="text-black font-inter text-base leading-normal">
                    Address
                  </p>
                  <p className="text-black/60 font-inter text-sm font-light leading-normal">
                    Bengaluru, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-[21px]">
              <p className="text-black font-inter text-base leading-normal">
                Follow Us On
              </p>
              <div className="flex items-center gap-[30px]">
                <a
                  href="#"
                  className="w-6 h-6 text-[#CDAF5B] hover:text-[#CDAF5B]/80 transition-colors"
                >
                  <Instagram size={24} strokeWidth={1.5} />
                </a>
                <a
                  href="#"
                  className="w-6 h-6 text-[#CDAF5B] hover:text-[#CDAF5B]/80 transition-colors"
                >
                  <Twitter size={24} fill="currentColor" strokeWidth={0} />
                </a>
                <a
                  href="#"
                  className="w-6 h-6 text-[#CDAF5B] hover:text-[#CDAF5B]/80 transition-colors"
                >
                  <Facebook size={24} fill="currentColor" strokeWidth={0} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-[375px] relative overflow-hidden rounded-2xl shadow-md">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.90089754952!2d77.46612893427296!3d12.9539456158976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1756110978781!5m2!1sen!2sin"
          className="w-full h-full"
          style={{ border: 0 }}
          // allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <Footer />
    </div>
  );
}
