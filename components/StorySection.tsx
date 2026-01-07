
import React from 'react';

const StorySection: React.FC = () => {
  const StarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4 text-blue-800" }) => (
    <svg className={`${className} fill-current inline-block mx-1`} viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  );

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-white border-b-8 border-stone-900 pt-20 pb-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-10 p-12 pointer-events-none">
          <StarIcon className="w-64 h-64 text-stone-900" />
        </div>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <span className="text-4xl font-script text-stone-900 mb-4 block -rotate-2">Our Story</span>
          <h1 className="text-6xl md:text-9xl font-block text-red-800 uppercase tracking-tighter leading-none italic mb-8">
            SINCE 1994
          </h1>
          <div className="w-48 h-4 bg-blue-800 mx-auto mb-12"></div>
          <p className="text-2xl font-black uppercase text-stone-900 tracking-tight max-w-2xl mx-auto leading-tight italic">
            Three decades of feeding Owensville, one burger at a time.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative group">
            <div className="absolute -inset-4 bg-red-800 rounded-3xl -rotate-2 group-hover:-rotate-1 transition-transform shadow-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=1200" 
              alt="Vintage Diner Interior" 
              className="relative z-10 rounded-2xl border-8 border-white shadow-2xl object-cover aspect-video"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-block text-stone-900 uppercase italic tracking-tighter leading-none">
              A HEART FOR THE <span className="text-blue-800">COMMUNITY</span>
            </h2>
            <p className="text-xl text-stone-800 font-bold leading-relaxed italic">
              When Sandy first opened the doors in 1994, the goal was simple: create a place where neighbors could get a honest meal for a fair price. 
            </p>
            <p className="text-lg text-stone-700 leading-relaxed font-medium">
              Owensville isn't just a location to us—it's home. We've seen kids grow up, families celebrate graduations at our booths, and local workers recharge over morning coffee for thirty years.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div className="order-2 md:order-1 space-y-8">
            <h2 className="text-5xl font-block text-stone-900 uppercase italic tracking-tighter leading-none">
              THE <span className="text-red-800 text-6xl">RECIPE</span> FOR SUCCESS
            </h2>
            <p className="text-xl text-stone-800 font-bold leading-relaxed italic border-l-8 border-blue-800 pl-6">
              "We cook real food for our neighbors. That is all there is to it."
            </p>
            <p className="text-lg text-stone-700 leading-relaxed font-medium">
              Consistency is our secret ingredient. While the world changes outside our windows, you can count on Sandy's to serve the same high-quality steak hoagies and crispy pickles fries that made us a local legend in the 90s.
            </p>
          </div>
          <div className="order-1 md:order-2 relative group">
            <div className="absolute -inset-4 bg-blue-800 rounded-3xl rotate-2 group-hover:rotate-1 transition-transform shadow-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200" 
              alt="Fresh Prepared Food" 
              className="relative z-10 rounded-2xl border-8 border-white shadow-2xl object-cover aspect-video"
            />
          </div>
        </div>

        {/* Community Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-32">
          {[
            { label: 'SERVING SINCE', val: '1994', color: 'bg-stone-900' },
            { label: 'BURGERS GRILLED', val: '100K+', color: 'bg-red-800' },
            { label: 'LOCAL SMILES', val: 'COUNTLESS', color: 'bg-blue-800' }
          ].map((stat, i) => (
            <div key={i} className={`${stat.color} text-white p-10 rounded-3xl border-4 border-stone-900 shadow-[10px_10px_0px_0px_rgba(28,25,23,1)] text-center group hover:-translate-y-2 transition-transform`}>
              <p className="text-xs font-block uppercase tracking-[0.3em] mb-4 opacity-70">{stat.label}</p>
              <p className="text-5xl font-block tracking-tighter">{stat.val}</p>
            </div>
          ))}
        </div>

        {/* Closing Thought */}
        <div className="bg-stone-900 text-white p-16 rounded-[3rem] text-center border-8 border-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 flex flex-wrap gap-12 p-12">
            {[...Array(12)].map((_, i) => <StarIcon key={i} className="w-8 h-8 text-white" />)}
          </div>
          <div className="relative z-10">
            <h3 className="text-6xl font-script text-white italic mb-8">Join the Family</h3>
            <p className="text-2xl font-block uppercase tracking-tight text-red-100 max-w-3xl mx-auto mb-10">
              Whether you've been coming here for 30 years or it's your first time stepping through our door, we treat you like family. That's the Sandy's promise.
            </p>
            <div className="flex justify-center gap-2">
              {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-red-800" />)}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StorySection;
