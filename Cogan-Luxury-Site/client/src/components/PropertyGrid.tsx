import cabin1 from "@/assets/images/cabin-1.png";
import cabin2 from "@/assets/images/cabin-2.png";
import cabin3 from "@/assets/images/cabin-3.png";
import cabin4 from "@/assets/images/cabin-4.png";
import { Heart, Star, Users, Bed, Bath } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const properties = [
  {
    id: 1,
    image: cabin1,
    title: "The Forest A-Frame",
    location: "Lake Tahoe, CA",
    price: "$350",
    rating: 4.9,
    guests: 4,
    beds: 2,
    baths: 1,
  },
  {
    id: 2,
    image: cabin2,
    title: "Glass House Retreat",
    location: "Hudson Valley, NY",
    price: "$520",
    rating: 5.0,
    guests: 2,
    beds: 1,
    baths: 1,
  },
  {
    id: 3,
    image: cabin3,
    title: "Mountain Lodge",
    location: "Aspen, CO",
    price: "$850",
    rating: 4.8,
    guests: 8,
    beds: 4,
    baths: 3,
  },
  {
    id: 4,
    image: cabin4,
    title: "Canopy Treehouse",
    location: "Portland, OR",
    price: "$410",
    rating: 4.95,
    guests: 2,
    beds: 1,
    baths: 1,
  },
];

export default function PropertyGrid() {
  return (
    <section id="properties" className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Curated Stays
            </h2>
            <p className="text-muted-foreground max-w-lg">
              Hand-picked homes ensuring privacy, comfort, and unforgettable experiences in nature.
            </p>
          </div>
          <a href="#" className="hidden md:block text-primary font-medium hover:underline">
            View all properties
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl mb-4">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                  <Heart className="w-4 h-4 text-gray-700" />
                </button>
                <Badge className="absolute top-4 left-4 bg-white/90 text-foreground hover:bg-white border-0 backdrop-blur-sm shadow-sm">
                  <Star className="w-3 h-3 text-primary mr-1 fill-primary" /> {property.rating}
                </Badge>
              </div>

              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-lg font-bold group-hover:text-primary transition-colors">
                  {property.title}
                </h3>
                <span className="font-medium">{property.price}<span className="text-muted-foreground text-sm font-normal">/night</span></span>
              </div>
              
              <p className="text-muted-foreground text-sm mb-3">{property.location}</p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground border-t pt-3">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {property.guests} guests</span>
                <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {property.beds} beds</span>
                <span className="flex items-center gap-1"><Bath className="w-3 h-3" /> {property.baths} bath</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#" className="text-primary font-medium hover:underline">
            View all properties
          </a>
        </div>
      </div>
    </section>
  );
}
