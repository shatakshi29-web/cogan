import { Wifi, Coffee, Utensils, Music, Waves, Sun, Book, Speaker } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Amenities & Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            At Cogan's Place, we believe luxury lies in the details. Our homes are equipped with everything you need for a seamless, restorative stay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Block 1: Essentials */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-50">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
              <Wifi className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">Essentials</h3>
            <p className="text-muted-foreground mb-6">Stay connected or disconnect completely. We provide the basics so you don't have to worry.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" /> High-speed Starlink WiFi
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Smart Home Automation
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Premium Linens & Towels
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Eco-friendly Toiletries
              </li>
            </ul>
            <Button variant="outline" className="w-full">View Details</Button>
          </div>

          {/* Block 2: Kitchen & Dining */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full -mr-4 -mt-4" />
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
              <Utensils className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">Kitchen & Dining</h3>
            <p className="text-muted-foreground mb-6">Gourmet kitchens fully stocked for creating memorable meals with loved ones.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Chef-grade Appliances
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Nespresso Machine & Local Beans
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Cast Iron Cookware
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Outdoor Grill & Pizza Oven
              </li>
            </ul>
            <Button variant="outline" className="w-full">See Kitchens</Button>
          </div>

          {/* Block 3: Relaxation */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-50">
            <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mb-6 text-indigo-600">
              <Waves className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">Relaxation</h3>
            <p className="text-muted-foreground mb-6">Designed for downtime. Immerse yourself in comfort and tranquility.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Private Hot Tubs
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Vinyl Record Players
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Yoga Mats & Meditation Cushions
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Curated Library
              </li>
            </ul>
            <Button variant="outline" className="w-full">Explore Wellness</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
