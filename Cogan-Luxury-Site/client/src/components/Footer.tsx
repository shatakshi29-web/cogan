import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-serif font-bold mb-6">Cogan's Place</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Curating exceptional escapes for the modern traveler. Reconnect with nature without compromising on luxury.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h3 className="font-bold mb-6">Explore</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Properties</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-6">Support</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-6">Newsletter</h3>
          <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and travel inspiration.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white/10 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 flex-1"
            />
            <button className="bg-white text-foreground px-4 py-2 rounded text-sm font-bold hover:bg-gray-100 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Cogan's Place. All rights reserved.</p>
        <p>Designed with Replit Agent</p>
      </div>
    </footer>
  );
}
