
import React, { useState } from 'react';
import { AppView } from './types';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import InfoGrid from './components/InfoGrid';
import StorySection from './components/StorySection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('Home');

  const renderContent = () => {
    switch (view) {
      case 'Home':
        return (
          <div className="animate-in fade-in duration-700">
            <Hero setView={setView} />
            
            <div className="bg-white py-20 border-b border-stone-200">
              <section className="max-w-5xl mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                  <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-6 italic uppercase tracking-tighter">
                      Open since 1994
                    </h2>
                    <p className="text-xl text-stone-800 leading-tight mb-6 font-bold">
                      Sandy's has been in Owensville for 30 years. We serve the same favorites and hot coffee we did on day one. 
                    </p>
                    <p className="text-lg text-stone-700 italic border-l-8 border-red-800 pl-6 mb-8 font-medium">
                      "We cook real food for our neighbors. That is all there is to it." — Sandy
                    </p>
                    <div className="flex flex-wrap gap-4">
                       <button 
                        onClick={() => setView('Story')}
                        className="bg-stone-900 text-white px-6 py-4 rounded-lg shadow-lg hover:bg-stone-800 transition-colors"
                       >
                        <p className="text-2xl font-black">30+</p>
                        <p className="text-[10px] uppercase font-black tracking-widest text-stone-400">Read Our Story</p>
                      </button>
                      <div className="bg-stone-100 px-6 py-4 rounded-lg border-2 border-stone-200">
                        <p className="text-2xl font-black text-stone-900">Est. 1994</p>
                        <p className="text-[10px] uppercase font-black tracking-widest text-stone-400">Local Legend</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 w-full">
                    <img 
                      src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800" 
                      alt="Sandy's Interior" 
                      className="rounded-2xl shadow-2xl border-4 border-white"
                      loading="lazy"
                    />
                  </div>
                </div>
              </section>
            </div>
            
            <div className="py-20 bg-stone-50">
              <div className="max-w-5xl mx-auto px-4 text-center mb-12">
                <h3 className="text-5xl font-black uppercase tracking-tighter italic text-stone-900 mt-2">Hours & Location</h3>
              </div>
              <InfoGrid />
            </div>
          </div>
        );
      case 'Menu':
        return (
          <div className="animate-in fade-in duration-500 bg-white">
            <MenuSection />
          </div>
        );
      case 'Story':
        return (
          <div className="animate-in fade-in duration-500">
            <StorySection />
          </div>
        );
      case 'Hours':
      case 'Location':
        return (
          <div className="animate-in fade-in duration-500 py-12 pb-32">
             <div className="max-w-5xl mx-auto px-4 mb-16 text-center">
              <h2 className="text-6xl font-black uppercase italic text-stone-900 tracking-tighter mt-4">Visit Us</h2>
              <div className="w-24 h-4 bg-stone-900 mx-auto mt-4"></div>
            </div>
            <InfoGrid />
            <div className="max-w-5xl mx-auto px-4 mt-12 text-center">
               <button 
                  onClick={() => setView('Home')}
                  className="text-stone-400 font-black uppercase tracking-widest hover:text-stone-900 transition-colors"
               >
                 Back
               </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50">
      <Navigation currentView={view} setView={setView} />
      <main className="flex-grow pb-16 sm:pb-0">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
