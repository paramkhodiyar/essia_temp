import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/ui/navbar';
import Footer from '../components/ui/footer';

const BlogDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Mock blog data - in a real app, this would be fetched based on the slug
  const blogData = {
    id: slug,
    category: "PRODUCT BLOG",
    title: "Choosing the right candle with the atmosphere",
    author: {
      name: "Alexa J.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=56&h=56"
    },
    date: "Jun 12, 2025",
    heroImage: "https://api.builder.io/api/v1/image/assets/TEMP/c79a5f0962f5d0cc3cd9fc54ea0c17a6876b4c53?width=2258",
    sideImage: "https://api.builder.io/api/v1/image/assets/TEMP/c8e63cda0966781c48768555ef4daa5082a2e436?width=642",
    content: `Candles do more than light up a room — they set the mood, calm the mind, and add personality to your space. But with so many options (soy, beeswax, essential oils, oh my!), how do you pick the one that suits you? Whether you're looking to relax, focus, or simply vibe, this quick guide will help you choose the candle that matches your mood, lifestyle, and energy.

Here's a lil' guide to help you pick the perfect candle for your space, mood, and moment:

**1. Know Your Purpose**
• Stress relief or sleep? → Go for lavender, chamomile, or ylang ylang.
• Focus or productivity? → Choose eucalyptus, peppermint, or citrus blends.
• Romantic & cozy vibes? → Try vanilla, rose, or sandalwood.
• Cleansing the energy? → White sage, frankincense, or cedarwood work wonders.

**2. Check the Wax Type**
• Soy Wax: Clean burn, eco-friendly, longer-lasting 💚
• Beeswax: Natural, purifies the air, luxe vibe 🍯
• Paraffin: Stronger scent throw, but not the cleanest 🧪

**3. Wick Matters Too**
• Wooden wick: Gives that cozy crackle sound (like a tiny fireplace!)
• Cotton wick: Classic and reliable for a smooth burn

**4. Match with Your Space**
• Small room? Go light with subtle florals or fresh linen.
• Big room? You'll need stronger scents like amber, oud, or musk to fill the space.`
  };

  // Mock related blog posts
  const relatedPosts = [
    {
      id: 1,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=48&h=48"
      },
      date: "Jun 12, 2025",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a030f0c7cefe1b5e3d01e5914715c23281a347cd?width=716",
      category: "PRODUCT"
    },
    {
      id: 2,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=48&h=48"
      },
      date: "Jun 12, 2025",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/3558db256c7b56407738be71b9006f952b3bd6f6?width=714",
      category: "PRODUCT"
    },
    {
      id: 3,
      title: "Choosing the right candle with the atmosphere",
      author: {
        name: "Alexa J.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=48&h=48"
      },
      date: "Jun 12, 2025",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/b01a39892da3313d4eaa664676d3ef7b3d065383?width=716",
      category: "PRODUCT"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Blog Header */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="text-base font-inter text-black tracking-wide">
              {blogData.category}
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-medium text-black leading-tight mb-8">
            {blogData.title}
          </h1>

          {/* Author Info */}
          <div className="flex items-center mb-8">
            <img
              src={blogData.author.avatar}
              alt={blogData.author.name}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover mr-4"
            />
            <div>
              <h3 className="text-lg lg:text-xl font-inter font-medium text-black">
                {blogData.author.name}
              </h3>
              <p className="text-base lg:text-lg font-inter text-black">
                {blogData.date}
              </p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-12">
          <img
            src={blogData.heroImage}
            alt={blogData.title}
            className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Content Section */}
        <div className="lg:flex lg:gap-12 mb-16">
          <div className="lg:w-2/3">
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-[#414141] font-inter text-xl leading-relaxed whitespace-pre-line"
                style={{ lineHeight: '170.52%' }}
              >
                {blogData.content.split('**').map((part, index) => {
                  if (index % 2 === 1) {
                    // This is a bold part
                    return <strong key={index} className="font-bold text-[#414141]">{part}</strong>;
                  }
                  return part;
                })}
              </div>
            </div>
          </div>
          
          {/* Side Image */}
          <div className="lg:w-1/3 mt-8 lg:mt-0">
            <img
              src={blogData.sideImage}
              alt="Candle atmosphere"
              className="w-full h-48 sm:h-64 lg:h-60 object-cover rounded-lg shadow-md"
            />
          </div>
        </div>

        {/* Latest Blog Section */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-playfair font-medium text-black mb-8 lg:mb-12">
            Latest Blog
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedPosts.map((post) => (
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
                    
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-playfair font-medium text-black leading-tight mb-4 group-hover:text-[#B88E2F] transition-colors duration-300">
                      {post.title}
                    </h3>
                    
                    <div className="flex items-center">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3"
                      />
                      <div>
                        <h4 className="text-sm lg:text-base font-inter font-medium text-black">
                          {post.author.name}
                        </h4>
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
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetails;
