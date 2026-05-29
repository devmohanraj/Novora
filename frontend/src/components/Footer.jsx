import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200/50 bg-[#FAF9F6] py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          {/* Left info */}
          <div>
            <p className="text-sm font-medium text-zinc-500">
              © {new Date().getFullYear()} Novora. All rights reserved.
            </p>
          </div>

          {/* Center heart note */}
          <div className="flex items-center gap-1 text-sm text-zinc-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>for the modern reading experience.</span>
          </div>

          {/* Right link lists */}
          <div className="flex items-center gap-4 text-xs font-semibold text-zinc-400">
            <span className="hover:text-zinc-600 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
            <span className="hover:text-zinc-600 cursor-pointer transition-colors">Terms of Service</span>
            <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
            <span className="hover:text-zinc-600 cursor-pointer transition-colors">Help Center</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
