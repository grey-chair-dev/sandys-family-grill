import React from 'react';
import { WEEKLY_HOURS, ADDRESS, PHONE, MAPS_URL } from '../constants';

const InfoGrid: React.FC = () => {
  const currentDay = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());

  return (
    <section className="max-w-5xl mx-auto px-4 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <div className="bg-white p-12 border-8 border-stone-900 shadow-[20px_20px_0px_0px_rgba(28,25,23,1)]">
          <h2 className="text-4xl font-block mb-10 text-stone-900 uppercase italic tracking-tighter border-b-4 border-red-800 pb-2">
            HOURS
          </h2>
          <div className="space-y-5">
            {WEEKLY_HOURS.map((h) => (
              <div 
                key={h.day} 
                className={`flex justify-between py-2 text-lg font-block uppercase tracking-tight ${h.day === currentDay ? 'text-red-800 bg-red-50 -mx-6 px-6 border-l-8 border-red-800' : 'text-stone-900'}`}
              >
                <span>{h.day}</span>
                <span>{h.isClosed ? 'CLOSED' : `${h.open} - ${h.close}`}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-12 border-8 border-stone-900 shadow-[20px_20px_0px_0px_rgba(28,25,23,1)] flex flex-col">
          <h2 className="text-4xl font-block mb-10 text-stone-900 uppercase italic tracking-tighter border-b-4 border-red-800 pb-2">
             LOCATION
          </h2>
          <div className="space-y-12 flex-grow">
            <div>
              <p className="text-[12px] font-block text-stone-400 uppercase tracking-widest mb-2">OUR ADDRESS</p>
              <p className="text-3xl font-block text-stone-900 leading-tight">{ADDRESS}</p>
            </div>
            <div>
              <p className="text-[12px] font-block text-stone-400 uppercase tracking-widest mb-2">ORDER BY PHONE</p>
              <a href={`tel:${PHONE}`} className="text-5xl font-block text-red-800 hover:text-red-900 transition-colors tracking-tighter block mt-2">
                {PHONE}
              </a>
            </div>
          </div>
          <a 
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-16 block w-full text-center bg-stone-900 text-white py-6 rounded-xl hover:bg-red-800 transition-all font-block text-lg uppercase tracking-widest shadow-xl active:scale-95 border-4 border-stone-900"
          >
            OPEN IN GOOGLE MAPS
          </a>
        </div>

        <div className="bg-red-800 p-12 text-white border-8 border-stone-900 shadow-[20px_20px_0px_0px_rgba(28,25,23,1)]">
           <h2 className="text-4xl font-block mb-10 uppercase italic tracking-tighter border-b-4 border-red-900 pb-2">
            EST. 1994
          </h2>
          <div className="space-y-8 font-bold italic text-2xl text-red-100">
            <p className="leading-tight">We cook real food for our neighbors. That is all there is to it.</p>
            <div className="pt-12 border-t-4 border-red-900">
              <span className="block text-6xl font-block text-white not-italic tracking-tighter">30+ YEARS</span>
              <span className="text-sm font-block uppercase tracking-[0.4em] text-red-200">LOCAL & FAMILY OWNED</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoGrid;