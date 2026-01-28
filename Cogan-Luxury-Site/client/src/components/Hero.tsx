import { Search } from "lucide-react";
import heroBg from "@/assets/images/hero-bg.png";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Luxury Cabin"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-shadow tracking-tight">
          Find your peace in nature
        </h1>
        <p className="text-lg md:text-xl font-light mb-8 opacity-90 text-balance">
          Discover our curated collection of luxury cabins and holiday homes designed for relaxation and reconnection.
        </p>

        {/* Search Bar */}
        <div className="bg-white p-2 rounded-full shadow-xl flex items-center max-w-xl mx-auto transform transition-transform hover:scale-[1.02]">
          <div className="flex-1 px-6 border-r border-gray-100 hidden sm:block">
            <label className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Location</label>
            <input type="text" placeholder="Where to?" className="w-full text-gray-800 outline-none placeholder:text-gray-400 bg-transparent" />
          </div>
          <div className="flex-1 px-6 border-r border-gray-100 hidden sm:block">
             <label className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Date</label>
             <input type="text" placeholder="Add dates" className="w-full text-gray-800 outline-none placeholder:text-gray-400 bg-transparent" />
          </div>
          <div className="flex-1 px-6 sm:hidden">
             <input type="text" placeholder="Search destinations..." className="w-full text-gray-800 outline-none placeholder:text-gray-400 bg-transparent py-2" />
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white p-4 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
