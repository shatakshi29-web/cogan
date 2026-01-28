import londonImg from "@/assets/images/london-location.png";
import { Button } from "@/components/ui/button";

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={londonImg} 
              alt="London Location" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-lg shadow-lg max-w-xs">
              <p className="font-serif font-bold text-lg mb-1">Cogan's Place HQ</p>
              <p className="text-sm text-muted-foreground">12 Kensington High St, London, UK</p>
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Visit Us</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground leading-tight">
            Experience the charm of London living
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            While our cabins offer a retreat into nature, our flagship townhouse in the heart of Kensington serves as a sanctuary within the city. Visit our showroom to plan your next escape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
              Get Directions
            </Button>
            <Button size="lg" variant="outline" className="border-foreground text-foreground hover:bg-foreground/5">
              Contact Concierge
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
