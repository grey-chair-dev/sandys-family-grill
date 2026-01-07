
import React, { useRef } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS, PHONE } from '../constants';

const MenuSection: React.FC = () => {
  const categories: MenuItem['category'][] = ['Starters', 'Sandwiches', 'Hoagies', 'Wings', 'Favorites', 'Sides', 'Beverages'];
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  
  const popularItems = MENU_ITEMS.filter(item => item.popular);

  const scrollToSection = (category: string) => {
    sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Fixed StarIcon type definition to correctly handle React props like 'key'
  const StarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4 text-blue-800" }) => (
    <svg className={`${className} fill-current inline-block mx-1`} viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  );

  return (
    <section className="bg-white min-h-screen pb-32 relative">
      {/* Floating Call Button for Desktop */}
      <div className="hidden lg:block fixed bottom-10 right-10 z-[100] group">
        <div className="absolute -inset-2 bg-red-800/20 rounded-2xl blur-xl group-hover:bg-red-800/40 transition-all animate-pulse"></div>
        <a 
          href={`tel:${PHONE}`}
          className="relative flex items-center gap-4 bg-red-800 text-white px-8 py-5 rounded-2xl border-4 border-stone-900 shadow-[8px_8px_0px_0px_rgba(28,25,23,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          <div className="bg-white p-2 rounded-lg">
            <svg className="w-6 h-6 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-block text-xs uppercase tracking-[0.2em] leading-none mb-1 opacity-80">Order Now</span>
            <span className="font-block text-xl uppercase tracking-wider">{PHONE}</span>
          </div>
        </a>
      </div>

      <div className="sticky top-24 z-40 bg-white border-b-8 border-stone-900 overflow-x-auto whitespace-nowrap scrollbar-hide py-5 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 flex gap-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-6 py-3 bg-red-800 text-white rounded font-block text-xs uppercase shadow-sm"
          >
            TOP
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => scrollToSection(category)}
              className="px-6 py-3 bg-stone-100 border-2 border-stone-200 rounded font-block text-xs uppercase text-stone-900 hover:border-blue-800 transition-all shadow-sm"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-16">
        {/* Upsell Banner */}
        <div className="mb-16 bg-blue-800 text-white p-8 rounded-2xl border-4 border-stone-900 shadow-xl text-center font-block text-2xl uppercase italic">
          <span className="flex items-center justify-center gap-4">
            <StarIcon className="w-4 h-4 text-white" /> ADD SIDE FRY & DRINK $5 <StarIcon className="w-4 h-4 text-white" />
          </span>
        </div>

        <div className="mb-24 bg-stone-50 p-10 rounded-3xl border-4 border-stone-900 shadow-[16px_16px_0px_0px_rgba(28,25,23,1)]">
           <div className="flex items-center gap-4 mb-10">
            <span className="bg-red-800 text-white px-4 py-2 text-xs font-block uppercase tracking-widest rounded">MUST TRY</span>
            <h3 className="text-4xl font-block text-stone-900 uppercase italic">LOCAL FAVORITES</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {popularItems.slice(0, 4).map(item => (
              <div key={`fav-${item.id}`} className="flex justify-between items-start gap-4 group cursor-default p-2 rounded-xl transition-all duration-300 hover:bg-white hover:scale-[1.05] hover:shadow-md">
                <div>
                  <h4 className="text-2xl font-block text-stone-900 uppercase leading-none mb-2 group-hover:text-blue-800 transition-colors">{item.name}</h4>
                  <p className="text-stone-600 text-sm font-bold italic line-clamp-1">{item.description}</p>
                </div>
                <span className="text-2xl font-block text-red-800">${item.price}</span>
              </div>
            ))}
          </div>
        </div>

        <header className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-0 right-0 border-b-8 border-stone-100 -z-10"></div>
          <h2 className="text-6xl md:text-9xl font-script text-stone-900 italic bg-white inline-block px-12 -rotate-2">
            The Menu
          </h2>
        </header>
        
        <div className="space-y-32">
          {categories.map(category => (
            <div 
              key={category} 
              ref={el => sectionRefs.current[category] = el}
              className="scroll-mt-56"
            >
              <div className="flex items-center gap-6 border-b-8 border-stone-900 pb-4 mb-12">
                <StarIcon />
                <h3 className="text-5xl font-block text-stone-900 uppercase italic">
                  {category}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-y-16">
                {MENU_ITEMS.filter(item => item.category === category).map(item => (
                  <div 
                    key={item.id} 
                    className="group flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b-4 border-stone-50 pb-12 px-6 -mx-6 rounded-2xl transition-all duration-300 hover:bg-red-50/50 hover:scale-[1.02] hover:translate-x-2 cursor-default"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <h4 className="text-3xl font-block text-stone-900 uppercase tracking-tight group-hover:text-blue-800 transition-colors">
                          {item.name}
                        </h4>
                        {item.popular && (
                          <div className="flex items-center bg-red-50 text-red-800 px-3 py-1 rounded-full border border-red-200">
                             <StarIcon className="w-4 h-4 text-red-800" />
                             <span className="text-[10px] font-block uppercase ml-1">POPULAR</span>
                          </div>
                        )}
                      </div>
                      <p className="text-stone-800 text-xl leading-relaxed italic max-w-2xl font-bold">
                        {item.description}
                      </p>
                    </div>
                    <div className="shrink-0 pt-2">
                      <span className="text-4xl font-block text-red-800 tracking-tighter">${item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Persistent Call to Action at Bottom of Menu */}
        <div className="mt-32 bg-red-800 p-12 rounded-[2rem] border-8 border-stone-900 shadow-[20px_20px_0px_0px_rgba(28,25,23,1)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/10 transition-colors"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="font-script text-white text-5xl mb-6 -rotate-2">Hungry?</span>
            <h4 className="font-block text-white text-4xl md:text-6xl uppercase tracking-tighter italic mb-8">
              PLACE YOUR ORDER FOR PICKUP
            </h4>
            <a 
              href={`tel:${PHONE}`}
              className="inline-flex flex-col items-center bg-white text-stone-900 px-12 py-8 rounded-2xl border-4 border-stone-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all active:scale-95"
            >
              <span className="font-block text-xs uppercase tracking-[0.4em] mb-2 opacity-60">TAP TO CALL</span>
              <span className="font-block text-5xl md:text-7xl tracking-tighter text-red-800">{PHONE}</span>
            </a>
            <p className="mt-8 font-black text-red-100 uppercase tracking-widest text-sm">
              <StarIcon className="w-3 h-3 text-white mr-2" />
              WE'LL HAVE IT READY FOR YOU
              <StarIcon className="w-3 h-3 text-white ml-2" />
            </p>
          </div>
        </div>

        <div className="mt-32 p-16 bg-stone-900 text-white border-8 border-stone-900 rounded-3xl text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex flex-wrap justify-around p-4">
             {[...Array(24)].map((_, i) => <StarIcon key={i} />)}
           </div>
          <h5 className="text-5xl font-script italic mb-10 relative z-10 text-white">Sandy's Family Grill</h5>
          <p className="text-stone-300 text-base italic max-w-2xl mx-auto relative z-10 leading-relaxed font-medium">
            * Notice: Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness. 
          </p>
          <div className="mt-12 flex justify-center gap-4 relative z-10">
             {[...Array(7)].map((_, i) => <StarIcon key={i} className="w-4 h-4 text-red-800" />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
