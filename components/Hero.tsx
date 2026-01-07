
import React from 'react';
import { AppView } from '../types';
import { WEEKLY_HOURS, PHONE, MAPS_URL, LOGO_URL } from '../constants';

interface HeroProps {
  setView: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const now = new Date();
  const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
  const todayHours = WEEKLY_HOURS.find(h => h.day === dayName);
  
  const isOpenNow = () => {
    if (!todayHours || todayHours.isClosed) return false;
    
    const [openTime, openPeriod] = todayHours.open.split(' ');
    const [closeTime, closePeriod] = todayHours.close.split(' ');
    
    const parseTime = (timeStr: string, period: string) => {
      let [hrs, mins] = timeStr.split(':').map(Number);
      if (period === 'PM' && hrs !== 12) hrs += 12;
      if (period === 'AM' && hrs === 12) hrs = 0;
      const d = new Date();
      d.setHours(hrs, mins, 0);
      return d;
    };

    const openDate = parseTime(openTime, openPeriod);
    const closeDate = parseTime(closeTime, closePeriod);
    
    return now >= openDate && now <= closeDate;
  };

  const openStatus = isOpenNow();

  const StarIcon: React.FC<{ color?: string }> = ({ color = "text-blue-800" }) => (
    <svg className={`w-6 h-6 ${color} fill-current inline-block`} viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  );

  return (
    <section className="relative bg-stone-50 overflow-hidden border-b-8 border-blue-800">
      {/* Star Row Background Decor */}
      <div className="absolute top-0 left-0 w-full h-8 flex justify-around opacity-20 py-1">
        {[...Array(20)].map((_, i) => <StarIcon key={i} color="text-red-800" />)}
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 md:py-32 relative">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="flex-1 text-center md:text-left z-10">
            <div className={`inline-flex items-center mb-8 px-6 py-3 rounded-lg border-4 ${openStatus ? 'bg-white border-green-600 text-green-700' : 'bg-white border-red-700 text-red-700'} shadow-md animate-fade-in-up`}>
              <span className={`w-4 h-4 rounded-full mr-3 ${openStatus ? 'bg-green-600 animate-pulse' : 'bg-red-700'}`}></span>
              <span className="text-base font-block uppercase tracking-widest">
                {openStatus ? "WE ARE OPEN" : 'CLOSED NOW'}
              </span>
              {todayHours && <span className="ml-4 font-black border-l-2 border-stone-200 pl-4">Until {todayHours.close}</span>}
            </div>
            
            <div className="mb-8">
              <span className="text-6xl md:text-9xl font-script text-stone-900 leading-none block -rotate-3 animate-fade-in-up delay-100">
                Sandy's
              </span>
              <span className="text-3xl md:text-5xl font-block text-red-800 uppercase tracking-tighter block mt-2 animate-fade-in-up delay-200">
                FAMILY GRILL
              </span>
            </div>
            
            <p className="text-xl md:text-3xl text-stone-800 mb-12 max-w-lg leading-tight font-black uppercase tracking-tight animate-fade-in-up delay-300">
              BURGERS, HOAGIES, & STARTERS. <br/> <span className="text-blue-800">OWENSVILLE'S HOME TOWN SPOT.</span>
            </p>

            <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 animate-fade-in-up delay-400">
              <button 
                onClick={() => setView('Menu')}
                className="bg-red-800 hover:bg-red-900 text-white px-8 py-5 rounded-lg text-xl font-block transition-all shadow-lg active:scale-95 uppercase border-4 border-stone-900"
              >
                THE MENU
              </button>
              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-5 rounded-lg text-xl font-block transition-all shadow-lg active:scale-95 uppercase border-4 border-stone-900"
              >
                DIRECTIONS
              </a>
            </div>
            
            <button 
              onClick={() => setView('Menu')}
              className="sm:hidden w-full bg-red-800 text-white py-6 rounded-xl text-2xl font-block uppercase tracking-tighter mb-8 shadow-xl border-4 border-stone-900 animate-fade-in-up delay-400"
            >
              SEE MENU
            </button>
          </div>
          
          <div className="flex-1 w-full relative animate-fade-in-up delay-500">
            <div className="relative group">
              <div className="absolute -inset-6 bg-blue-800 rounded-3xl rotate-3 transition-transform group-hover:rotate-1 shadow-xl"></div>
              <div className="absolute -inset-6 bg-red-800 rounded-3xl -rotate-3 transition-transform group-hover:-rotate-1 shadow-xl"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl border-8 border-white bg-white aspect-square flex items-center justify-center p-8">
                <img 
                  src={LOGO_URL} 
                  alt="Sandy's Logo" 
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom Star Row Decor */}
      <div className="absolute bottom-0 left-0 w-full h-8 flex justify-around opacity-20 py-1">
        {[...Array(20)].map((_, i) => <StarIcon key={i} />)}
      </div>
    </section>
  );
};

export default Hero;
