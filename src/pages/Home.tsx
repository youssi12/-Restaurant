import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  const features = [
    { icon: Star, title: "Michelin Starred", desc: "Recognized for our commitment to culinary excellence." },
    { icon: Clock, title: "Fresh Daily", desc: "Ingredients sourced from local organic farms every morning." },
    { icon: Users, title: "Private Dining", desc: "Exclusive spaces for your most intimate celebrations." }
  ];

  const highlights = [
    {
      name: "Peach Glazed Salmon",
      price: "$34",
      desc: "Wild-caught salmon with a honey-peach reduction and roasted asparagus.",
      img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Summer Burrata",
      price: "$18",
      desc: "Creamy burrata, heirloom tomatoes, peach slices, and balsamic glaze.",
      img: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Saffron Risotto",
      price: "$28",
      desc: "Arborio rice infused with saffron, topped with seared scallops.",
      img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1 bg-primary/20 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium mb-6">
              Now Open for Dinner
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-bold mb-8 leading-tight">
              A Taste of <span className="text-primary italic">Elegance</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-lg">
              Discover a symphony of flavors where modern Mediterranean cuisine meets the warmth of a golden sunset.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all flex items-center gap-2">
                View Menu <ArrowRight size={20} />
              </Link>
              <Link to="/reservations" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.2 }}
                className="text-center p-8 rounded-3xl bg-secondary/50 border border-primary/5"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                  <f.icon size={32} />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Chef's Recommendations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our seasonal favorites, carefully curated to showcase the best of the harvest.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border"
              >
                <div className="h-64 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-serif text-2xl font-bold">{item.name}</h3>
                    <span className="text-primary font-bold text-xl">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground mb-6">{item.desc}</p>
                  <Link to="/menu" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    Full Menu <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-[3rem] overflow-hidden bg-primary p-12 md:p-24 text-center text-primary-foreground">
            <div className="absolute inset-0 opacity-10">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000" alt="Pattern" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8">Ready for an unforgettable evening?</h2>
              <p className="text-xl mb-12 opacity-90">Join us at L'Ambre for a dining experience that transcends the ordinary. Tables fill up fast, so reserve yours today.</p>
              <Link to="/reservations" className="bg-white text-primary px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-xl inline-block">
                Make a Reservation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;