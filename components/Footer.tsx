
import React from 'react';
import { BUSINESS_NAME, ADDRESS, PHONE, FACEBOOK_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-20 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="mb-10">
          <span className="text-5xl font-script text-white block mb-2">Sandy's</span>
          <span className="text-xl font-block text-red-800 uppercase tracking-widest block">Family Grill</span>
        </div>
        
        <div className="space-y-3 mb-10 text-lg font-medium italic">
          <p>{ADDRESS}</p>
          <a href={`tel:${PHONE}`} className="hover:text-white transition-colors block">{PHONE}</a>
        </div>

        {/* Social Media Link */}
        <div className="flex justify-center mb-16">
          <a 
            href={FACEBOOK_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-blue-800 text-white px-8 py-4 rounded-xl border-4 border-stone-800 shadow-xl hover:bg-stone-800 hover:border-blue-800 transition-all group"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span className="font-block uppercase tracking-[0.2em] text-sm">FOLLOW US ON FACEBOOK</span>
          </a>
        </div>

        <div className="border-t border-stone-800 pt-10 text-sm">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
          <p className="mt-3 text-stone-600 font-bold uppercase tracking-widest text-[10px]">
            Proudly serving Owensville since 1994
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
