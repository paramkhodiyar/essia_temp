import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/ui/navbar';
import Footer from '../components/ui/footer';

const Blog: React.FC = () => {
  const featuredPost = {
    id: 1,
    title: "Choosing the right candle with the atmosphere",
    excerpt: "Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magn. Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magn.",
    author: {
      name: "Alexa J.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
    },
    date: "Jun 12, 2025",
    image: "https://images.unsplash.com/photo-1602874801006-2fe18341e93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800",
    category: "PRODUCT"
  };

  const blogPosts = [
    {
      id: 2,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1602874801006-2fe18341e93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    },
    {
      id: 3,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    },
    {
      id: 4,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1615887605989-fa49d5aa0e02?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    },
    {
      id: 5,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    },
    {
      id: 6,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    },
    {
      id: 7,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"
      },
      date: "Jun 12, 2025",
      image: "https://images.unsplash.com/photo-1602873177433-5750009b5fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "PRODUCT"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <Link to={`/blog/${featuredPost.id}`} className="order-2 lg:order-1 group">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-sm font-inter text-black tracking-wide">
                {featuredPost.category}
              </span>
            </div>

            <Link to={`/blog/${featuredPost.id}`} className="group">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-medium text-black leading-tight mb-6 group-hover:text-[#B88E2F] transition-colors duration-300">
                {featuredPost.title}
              </h1>
            </Link>

            <p className="text-base lg:text-lg font-lora text-[#414141] leading-relaxed mb-8">
              {featuredPost.excerpt}
            </p>

            <div className="flex items-center">
              <img
                src={featuredPost.author.avatar}
                alt={featuredPost.author.name}
                className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover mr-4"
              />
              <div>
                <h3 className="text-lg lg:text-xl font-inter font-medium text-black">
                  {featuredPost.author.name}
                </h3>
                <p className="text-base lg:text-lg font-inter text-black">
                  {featuredPost.date}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <article>
                <div className="mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 sm:h-56 lg:h-64 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="px-1">
                  <div className="mb-3">
                    <span className="text-sm font-inter text-black tracking-wide">
                      {post.category}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl lg:text-2xl font-playfair font-medium text-black leading-tight mb-4 group-hover:text-[#B88E2F] transition-colors duration-300">
                    {post.title}
                  </h2>

                  <div className="flex items-center">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <h3 className="text-sm lg:text-base font-inter font-medium text-black">
                        {post.author.name}
                      </h3>
                      <p className="text-xs lg:text-sm font-inter text-black">
                        {post.date}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="flex items-center gap-6 lg:gap-10">
            <button className="w-12 h-12 lg:w-15 lg:h-15 rounded-lg bg-[#B88E2F] text-white font-poppins text-lg lg:text-xl transition-all duration-300 hover:bg-[#A17A28] hover:scale-110">
              1
            </button>
            <button className="w-12 h-12 lg:w-15 lg:h-15 rounded-lg bg-[#F9F1E7] text-black font-poppins text-lg lg:text-xl transition-all duration-300 hover:bg-[#B88E2F] hover:text-white hover:scale-110">
              2
            </button>
            <button className="w-12 h-12 lg:w-15 lg:h-15 rounded-lg bg-[#F9F1E7] text-black font-poppins text-lg lg:text-xl transition-all duration-300 hover:bg-[#B88E2F] hover:text-white hover:scale-110">
              3
            </button>
            <button className="px-6 lg:px-8 h-12 lg:h-15 rounded-lg bg-[#F9F1E7] text-black font-poppins text-lg lg:text-xl font-light transition-all duration-300 hover:bg-[#B88E2F] hover:text-white hover:scale-110">
              Next
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
