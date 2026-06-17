import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Mains');

  const categories = ['Starters', 'Mains', 'Desserts', 'Drinks'];

  const menuItems = {
    Starters: [
      { name: "Peach & Prosciutto", price: "$16", desc: "Grilled peaches, crispy prosciutto, arugula, and honey-lemon vinaigrette." },
      { name: "Truffle Arancini", price: "$14", desc: "Crispy risotto balls with black truffle and mozzarella core." },
      { name: "Octopus Carpaccio", price: "$19", desc: "Thinly sliced Mediterranean octopus with capers and citrus oil." },
      { name: "Roasted Beet Salad", price: "$15", desc: "Golden beets, goat cheese mousse, and toasted walnuts." }
    ],
    Mains: [
      { name: "Peach Glazed Salmon", price: "$34", desc: "Wild-caught salmon with a honey-peach reduction and roasted asparagus." },
      { name: "Herb-Crusted Lamb", price: "$42", desc: "Rack of lamb with mint pea purée and fondant potatoes." },
      { name: "Saffron Risotto", price: "$28", desc: "Arborio rice infused with saffron, topped with seared scallops." },
      { name: "Wild Mushroom Pappardelle", price: "$26", desc: "Handmade pasta with forest mushrooms and parmesan cream." }
    ],
    Desserts: [
      { name: "Peach Tarte Tatin", price: "$12", desc: "Caramelized peaches on puff pastry with vanilla bean gelato." },
      { name: "Dark Chocolate Fondant", price: "$14", desc: "Warm chocolate cake with a molten center and raspberry coulis." },
      { name: "Lavender Panna Cotta", price: "$11", desc: "Silky cream infused with lavender and topped with honey." }
    ],
    Drinks: [
      { name: "Peach Bellini", price: "$15", desc: "Fresh peach purée and chilled Prosecco." },
      { name: "Smoked Old Fashioned", price: "$18", desc: "Bourbon, maple syrup, and cedar smoke." },
      { name: "Rosemary Lemonade", price: "$8", desc: "House-made lemonade with fresh rosemary sprigs." }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-40 pb-24 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold mb-6"
          >
            Our <span className="text-primary italic">Menu</span>
          </motion.h1>
          <p className="text-xl text-muted-foreground">A curated selection of seasonal dishes inspired by the Mediterranean coast.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105' 
                    : 'bg-secondary text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            <AnimatePresence mode="wait">
              {menuItems[activeCategory as keyof typeof menuItems].map((item, i) => (
                <motion.div
                  key={`${activeCategory}-${i}`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-serif text-2xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                    <div className="flex-grow border-b border-dotted border-primary/20 mx-4" />
                    <span className="font-bold text-primary">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Menu;