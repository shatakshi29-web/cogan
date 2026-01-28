import { TreePine, Wind, Zap, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <TreePine className="w-8 h-8" />,
    title: "Secluded Locations",
    description: "Every home is chosen for its privacy and connection to nature."
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "Fresh Air Guarantee",
    description: "Escape the city smog and breathe in the pristine mountain air."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Instant Booking",
    description: "Seamless digital booking experience without the hassle."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Verified Quality",
    description: "Each property is personally inspected to meet our high standards."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-6 opacity-90 p-3 bg-white/10 rounded-full">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
              <p className="opacity-80 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
