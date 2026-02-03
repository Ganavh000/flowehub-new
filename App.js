
import React from 'react';
import { Header } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { VirtualTryOn } from './components/VirtualTryOn.js';
import { Footer } from './components/Footer.js';
import { ShoppingBag } from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen selection:bg-rose-100 selection:text-rose-900">
      <Header />
      <main>
        <Hero />
        
        <section className="py-24 px-6 bg-white">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-5xl font-serif mb-6">Signature Garlands</h2>
                <p className="text-stone-600">Discover hand-woven masterpieces created by our master florists using only the freshest blooms.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-2 border-b-2 border-rose-600 font-medium text-rose-600">All</button>
                <button className="px-6 py-2 text-stone-400 hover:text-stone-900 transition-colors">Wedding</button>
                <button className="px-6 py-2 text-stone-400 hover:text-stone-900 transition-colors">Traditional</button>
                <button className="px-6 py-2 text-stone-400 hover:text-stone-900 transition-colors">Festive</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Pure Jasmine', price: '$45', img: 'https://images.unsplash.com/photo-1596131397999-cc923e738d2d?auto=format&fit=crop&q=80&w=400' },
                { name: 'Red Rose Premium', price: '$65', img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=400' },
                { name: 'Tuscan Sun Marigold', price: '$35', img: 'https://images.unsplash.com/photo-1591880911022-8224242a5321?auto=format&fit=crop&q=80&w=400' },
                { name: 'Orchid Dream', price: '$85', img: 'https://images.unsplash.com/photo-1534073828943-f801091bb270?auto=format&fit=crop&q=80&w=400' }
              ].map((item, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-6">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors" />
                    <button className="absolute bottom-6 right-6 bg-white p-4 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <ShoppingBag className="w-5 h-5 text-stone-900" />
                    </button>
                  </div>
                  <h3 className="text-xl font-serif mb-1">{item.name}</h3>
                  <p className="text-stone-500 font-medium">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <VirtualTryOn />

        <section className="py-24 bg-stone-900 text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="grid grid-cols-12 gap-4 h-full">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="h-full border-r border-white/20"></div>
              ))}
            </div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-serif mb-12">The <span className="italic text-rose-500">Flower</span> Difference</h2>
            <div className="grid md:grid-cols-3 gap-16">
              <div className="space-y-4">
                <div className="text-rose-500 text-5xl font-serif mb-4">01</div>
                <h4 className="text-2xl font-serif">Sourced Daily</h4>
                <p className="text-stone-400">Direct from local growers, our flowers are picked at sunrise for peak freshness.</p>
              </div>
              <div className="space-y-4">
                <div className="text-rose-500 text-5xl font-serif mb-4">02</div>
                <h4 className="text-2xl font-serif">Master Weavers</h4>
                <p className="text-stone-400">Our artisans have generations of experience in traditional garland making techniques.</p>
              </div>
              <div className="space-y-4">
                <div className="text-rose-500 text-5xl font-serif mb-4">03</div>
                <h4 className="text-2xl font-serif">Eco-Conscious</h4>
                <p className="text-stone-400">100% biodegradable materials and zero-plastic packaging for every arrangement.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
