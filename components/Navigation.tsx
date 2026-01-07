
import React from 'react';
import { AppView } from '../types';
import { LOGO_URL, PHONE } from '../constants';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems: { label: string; view: AppView }[] = [
    { label: 'Menu', view: 'Menu' },
    { label: 'Our Story', view: 'Story' },
    { label: 'Visit', view: 'Location' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b-8 border-stone-900 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-24">
            <div 
              className="flex items-center cursor-pointer shrink-0 group"
              onClick={() => setView('Home')}
            >
              <img 
                src={LOGO_URL} 
                alt="Sandy's Family Grill Logo" 
                className="h-20 w-20 object-contain rounded-full border-2 border-stone-100 group-hover:scale-105 transition-transform"
              />
              <div className="ml-3 flex flex-col justify-center">
                <span className="text-3xl font-script text-stone-900 leading-none -mb-1">
                  Sandy's
                </span>
                <span className="text-[12px] font-block uppercase tracking-widest text-red-800">
                  FAMILY GRILL
                </span>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center gap-6 h-full">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setView(item.view)}
                  className={`h-full px-3 text-sm font-block uppercase tracking-widest transition-all flex items-center border-b-8 ${
                    currentView === item.view || (item.view === 'Location' && currentView === 'Hours')
                      ? 'border-red-800 text-red-800 bg-red-50' 
                      : 'border-transparent text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a 
                href={`tel:${PHONE}`} 
                className="bg-blue-800 text-white px-6 py-4 rounded font-block text-xs uppercase transition-colors shadow-sm border-2 border-stone-900 hover:bg-blue-900 ml-4"
              >
                CALL NOW
              </a>
            </div>

            <div className="sm:hidden flex items-center gap-2">
               <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">OWENSVILLE, OH</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-[60] bg-stone-900 border-t-8 border-blue-800 px-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
        <div className="flex justify-around items-center h-16">
          <button 
            onClick={() => setView('Menu')}
            className={`flex flex-col items-center justify-center w-full h-full ${currentView === 'Menu' ? 'text-red-500' : 'text-white'}`}
          >
            <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            <span className="text-[9px] font-block uppercase tracking-widest">Menu</span>
          </button>

          <button 
            onClick={() => setView('Story')}
            className={`flex flex-col items-center justify-center w-full h-full ${currentView === 'Story' ? 'text-red-500' : 'text-white'}`}
          >
            <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="text-[9px] font-block uppercase tracking-widest">Story</span>
          </button>

          <a 
            href={`tel:${PHONE}`}
            className="flex flex-col items-center justify-center w-full h-full text-white"
          >
            <div className="bg-red-800 p-2 rounded-full -mt-8 border-4 border-stone-900 shadow-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </div>
            <span className="text-[9px] font-block uppercase tracking-widest mt-1">Call</span>
          </a>

          <button 
            onClick={() => setView('Location')}
            className={`flex flex-col items-center justify-center w-full h-full ${(currentView === 'Location' || currentView === 'Hours') ? 'text-red-500' : 'text-white'}`}
          >
            <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            <span className="text-[9px] font-block uppercase tracking-widest">Visit</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
