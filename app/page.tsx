'use client';

import Image from "next/image";
import { Star, MapPin, Clock, MessageCircle, ChevronRight, Menu as MenuIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";

const signatureDishes = [
  {
    name: "Colombo Spiced Benedict",
    description: "Poached eggs on artisanal sourdough with our signature Sri Lankan spiced hollandaise.",
    price: "LKR 1,800",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80"
  },
  {
    name: "Kandy Mountain Roast",
    description: "A robust, dark roast coffee brewed slowly to extract deep chocolatey notes.",
    price: "LKR 800",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80"
  },
  {
    name: "Coconut Sambol Toast",
    description: "Freshly grated coconut, chili, and lime on toasted multigrain bread.",
    price: "LKR 1,200",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80"
  },
  {
    name: "Mango Passion Smoothie",
    description: "A tropical burst of fresh local mangoes and passion fruit blended to perfection.",
    price: "LKR 950",
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&q=80"
  }
];

const testimonials = [
  {
    name: "Sarah T.",
    text: "The best iced coffee I've had outside of Colombo! The atmosphere is incredibly warm and welcoming.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "David L.",
    text: "Outstanding service and the spicy eggs benedict is an absolute must-try. Will be back!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Amaya M.",
    text: "A hidden gem. The locally sourced coffee beans make a huge difference in taste. Highly recommended.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  }
];

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);

  // Auto side-scroll for reviews on mobile/tablet
  useEffect(() => {
    const container = reviewsRef.current;
    if (!container) return;

    let isInteracting = false;
    
    const autoScroll = setInterval(() => {
      if (isInteracting) return;
      if (container.scrollWidth > container.clientWidth) {
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        if (Math.ceil(container.scrollLeft) >= maxScrollLeft - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' });
        }
      }
    }, 3500);

    const pause = () => { isInteracting = true; };
    const resume = () => { isInteracting = false; };

    container.addEventListener('touchstart', pause, { passive: true });
    container.addEventListener('touchend', resume);
    container.addEventListener('mouseenter', pause);
    container.addEventListener('mouseleave', resume);

    return () => {
      clearInterval(autoScroll);
      container.removeEventListener('touchstart', pause);
      container.removeEventListener('touchend', resume);
      container.removeEventListener('mouseenter', pause);
      container.removeEventListener('mouseleave', resume);
    };
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen font-sans selection:bg-orange-200 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-colors duration-300 ${isMobileMenuOpen ? 'bg-orange-50/0' : 'bg-white/90 backdrop-blur-md border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-50">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex-shrink-0">
              <a href="#" className="font-serif text-2xl font-bold text-orange-950 hover:text-orange-700 transition">Catalyst</a>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#vibe" className="text-gray-600 hover:text-orange-700 transition">Our Vibe</a>
              <a href="#menu" className="text-gray-600 hover:text-orange-700 transition">Menu</a>
              <a href="#reviews" className="text-gray-600 hover:text-orange-700 transition">Reviews</a>
              <a href="#footer" className="bg-orange-700 text-white px-5 py-2.5 rounded-full hover:bg-orange-800 transition font-medium">Book a Table</a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="text-stone-800 hover:text-orange-700 focus:outline-none p-2 -mr-2"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Full Screen Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="md:hidden fixed inset-0 z-40 bg-orange-50/98 backdrop-blur-3xl pt-24 px-6 pb-8 flex flex-col overflow-y-auto h-screen w-full"
            >
              <div className="flex flex-col space-y-8 text-center mt-8">
                <a onClick={() => setIsMobileMenuOpen(false)} href="#vibe" className="text-4xl font-serif text-stone-900 hover:text-orange-700 transition-colors">Our Vibe</a>
                <a onClick={() => setIsMobileMenuOpen(false)} href="#menu" className="text-4xl font-serif text-stone-900 hover:text-orange-700 transition-colors">Menu</a>
                <a onClick={() => setIsMobileMenuOpen(false)} href="#reviews" className="text-4xl font-serif text-stone-900 hover:text-orange-700 transition-colors">Reviews</a>
                
                <div className="pt-10 w-full mt-4">
                  <a onClick={() => setIsMobileMenuOpen(false)} href="#footer" className="block w-full bg-orange-700 text-white px-5 py-4 rounded-full text-xl font-medium shadow-xl shadow-orange-900/20">
                    Book a Table
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80"
            alt="Delicious steaming cup of coffee and fresh food"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/60 to-stone-900/40"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl text-center sm:text-left mx-auto sm:mx-0"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] mb-4 sm:mb-6">
              Experience Authentic Flavors in the Heart of the City.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-stone-200 mb-8 sm:mb-10 max-w-lg mx-auto sm:mx-0">
              A cozy retreat where local heritage meets modern culinary artistry. Every cup tells a story, every dish feels like home.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
              <a href="#footer" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 sm:py-4 text-base font-medium rounded-full text-white bg-orange-700 hover:bg-orange-600 transition shadow-lg shadow-orange-900/20">
                Book a Table
              </a>
              <a href="#menu" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 sm:py-4 text-base font-medium rounded-full text-white bg-transparent border-2 border-white/80 hover:bg-white/10 transition">
                View Menu
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Vibe Section */}
      <section id="vibe" className="py-16 sm:py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative h-64 sm:h-96 lg:h-[650px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                  alt="Cozy interior of Catalyst Cafe"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2 text-center sm:text-left"
            >
              <h2 className="text-orange-700 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 sm:mb-3">Our Vibe</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-900 mb-4 sm:mb-6 leading-tight">
                Rooted in tradition, crafted for today.
              </h3>
              <p className="text-base sm:text-lg text-stone-600 mb-4 sm:mb-6 leading-relaxed">
                Step away from the city&apos;s hustle and into a sanctuary of warmth. We take pride in sourcing our coffee beans directly from the lush highlands of Sri Lanka, working closely with local farmers to ensure every cup is as ethical as it is bold.
              </p>
              <p className="text-base sm:text-lg text-stone-600 mb-8 sm:mb-10 leading-relaxed">
                Our kitchen pairs these robust flavors with fresh, locally-sourced ingredients to create a menu that celebrates island heritage with a contemporary twist. You&apos;re not just grabbing coffee; you&apos;re taking a moment for yourself.
              </p>
              
              <div className="grid grid-cols-2 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-stone-100 text-left">
                <div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-stone-900 mb-1 sm:mb-2 text-center sm:text-left">100%</h4>
                  <p className="text-xs sm:text-sm font-medium text-stone-500 uppercase tracking-wide text-center sm:text-left">Locally Sourced Beans</p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-stone-900 mb-1 sm:mb-2 text-center sm:text-left">Daily</h4>
                  <p className="text-xs sm:text-sm font-medium text-stone-500 uppercase tracking-wide text-center sm:text-left">Fresh Pastries & Bread</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-16 sm:py-24 md:py-32 bg-[#F9F8F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
            <h2 className="text-orange-700 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 sm:mb-3">Menu Highlights</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-900 mb-4 sm:mb-6">Signature Offerings</h3>
            <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto">
              A glimpse into what makes our kitchen special. Handcrafted daily with love and the finest ingredients the island has to offer.
            </p>
          </div>

          {/* List/Grid layout - better adapted for mobile vertical scrolling */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {signatureDishes.map((dish, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-[1.25rem] p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-row gap-4 sm:gap-6 items-start group border border-stone-100 sm:border-transparent overflow-hidden"
              >
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 flex-shrink-0 rounded-xl overflow-hidden mt-1 sm:mt-0">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center text-left py-1 min-w-0">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-1 sm:mb-2 md:mb-3 gap-0.5 sm:gap-2">
                    <h4 className="text-base sm:text-lg md:text-xl font-serif text-stone-900 group-hover:text-orange-700 transition-colors leading-tight break-words">{dish.name}</h4>
                    <span className="text-sm sm:text-base md:text-lg font-medium text-orange-800 whitespace-nowrap mt-0.5 sm:mt-0">{dish.price}</span>
                  </div>
                  <p className="text-stone-500 text-xs sm:text-sm md:text-base leading-relaxed break-words">{dish.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-10 sm:mt-16 text-center">
             <button className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-medium rounded-full text-orange-800 bg-orange-50 hover:bg-orange-100 transition border border-orange-200">
                View Full Menu <ChevronRight size={18} className="ml-2 sm:ml-2" />
             </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-16 sm:py-24 md:py-32 bg-stone-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16 md:mb-20 px-4 sm:px-6 lg:px-8">
            <h2 className="text-orange-500 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-2 sm:mb-3">Community Love</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 sm:mb-6 text-white">What people are saying</h3>
          </div>

          {/* Horizontal scroll container on mobile/tablet, Grid on desktop */}
          <div ref={reviewsRef} className="flex overflow-x-auto snap-x snap-mandatory pb-8 pt-4 gap-4 px-4 lg:grid lg:grid-cols-3 lg:gap-8 lg:px-6 lg:pb-0 lg:pt-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {testimonials.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="min-w-[85vw] md:min-w-[45vw] lg:min-w-0 snap-center bg-stone-800/80 border border-stone-700 p-6 sm:p-8 md:p-10 rounded-[1.5rem] relative flex flex-col"
              >
                <div className="flex text-amber-500 mb-4 sm:mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" className="mr-0.5 sm:mr-1" />
                  ))}
                </div>
                <p className="text-base sm:text-lg text-stone-300 mb-6 sm:mb-8 font-serif italic leading-relaxed flex-grow">
                  &quot;{review.text}&quot;
                </p>
                <div className="flex items-center mt-auto border-t border-stone-700 pt-5 sm:pt-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-900 flex items-center justify-center text-orange-200 font-serif text-lg sm:text-xl mr-3 sm:mr-4 flex-shrink-0 overflow-hidden relative">
                    {review.avatar ? (
                      <Image src={review.avatar} alt={review.name} fill className="object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      review.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <h5 className="font-medium text-white text-base sm:text-lg">{review.name}</h5>
                    <p className="text-xs sm:text-sm text-stone-400">Google Review</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Location */}
      <footer id="footer" className="bg-stone-950 pt-16 sm:pt-20 md:pt-28 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12 sm:mb-16 md:mb-24 text-center sm:text-left">
            
            {/* Brand details */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
              <span className="font-serif text-3xl font-bold text-white mb-4 sm:mb-6 block">Catalyst Café</span>
              <p className="text-stone-400 mb-6 sm:mb-8 max-w-sm leading-relaxed text-sm sm:text-base">
                Where great coffee, authentic flavors, and beautiful moments come together. Stop by, we&apos;d love to host you.
              </p>
              <div className="space-y-4 sm:space-y-5 flex flex-col items-center sm:items-start w-full">
                <div className="flex items-start max-w-[250px] sm:max-w-none text-left">
                  <MapPin size={22} className="text-orange-500 mr-3 sm:mr-4 flex-shrink-0 mt-0.5" />
                  <p className="text-stone-300 text-sm sm:text-base">123 Independence Avenue, <br />Colombo 00700, Sri Lanka</p>
                </div>
                <div className="flex items-start max-w-[250px] sm:max-w-none text-left">
                  <Clock size={22} className="text-orange-500 mr-3 sm:mr-4 flex-shrink-0 mt-0.5" />
                  <p className="text-stone-300 text-sm sm:text-base">Mon - Sun: 8:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3 lg:ml-12 lg:pt-2 border-t border-stone-800 pt-8 sm:border-0 sm:pt-0">
              <h4 className="text-white font-semibold mb-5 sm:mb-6 uppercase tracking-widest text-xs sm:text-sm">Quick Links</h4>
              <ul className="space-y-3 sm:space-y-4">
                <li><a href="#vibe" className="text-stone-400 hover:text-orange-400 transition text-sm sm:text-base">Our Story</a></li>
                <li><a href="#menu" className="text-stone-400 hover:text-orange-400 transition text-sm sm:text-base">Menu</a></li>
                <li><a href="#" className="text-stone-400 hover:text-orange-400 transition text-sm sm:text-base">Make a Reservation</a></li>
                <li><a href="#" className="text-stone-400 hover:text-orange-400 transition text-sm sm:text-base">Contact Us</a></li>
              </ul>
            </div>

            {/* Google Map Embedded */}
            <div className="md:col-span-2 lg:col-span-5">
              <div className="bg-stone-800 p-2 rounded-2xl sm:rounded-3xl h-56 sm:h-64 md:h-80 overflow-hidden relative shadow-lg sm:shadow-2xl">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.58585973981!2d79.77380315488182!3d6.92183861214041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, borderRadius: '12px' }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-800 py-6 sm:py-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6 pb-8 md:pb-8">
            <p className="text-stone-500 text-xs sm:text-sm text-center md:text-left">
              © {new Date().getFullYear()} Catalyst Café. All rights reserved.
            </p>
            
            <a 
              href="https://wa.me/94701234567" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-3 rounded-full bg-[#25D366] text-white text-sm sm:text-base font-medium hover:bg-[#1DA851] transition shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle size={20} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
