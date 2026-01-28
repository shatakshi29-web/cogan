import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";
import Features from "@/components/Features";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans w-full overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <PropertyGrid />
        <Features />
        <Amenities />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
