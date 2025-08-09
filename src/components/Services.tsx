import { Card, CardContent } from "@/components/ui/card";
import { Home, Search, Heart, MessageCircle, Shield, TrendingUp } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Smart Property Search",
      description: "Find your perfect match quickly and easily with advanced filtering and AI-powered recommendations tailored to your preferences."
    },
    {
      icon: Home,
      title: "Virtual Tours",
      description: "Explore properties from anywhere with immersive 360° virtual tours and high-quality photos that bring listings to life."
    },
    {
      icon: Heart,
      title: "Save Favorites",
      description: "Create personalized wishlists and get instant notifications when similar properties become available in your preferred locations."
    },
    {
      icon: MessageCircle,
      title: "Direct Communication",
      description: "Connect directly with property owners and agents through our secure messaging platform for seamless communication."
    },
    {
      icon: Shield,
      title: "Verified Listings",
      description: "All properties are thoroughly verified to ensure accuracy and prevent fraudulent listings, giving you complete peace of mind."
    },
    {
      icon: TrendingUp,
      title: "Market Insights",
      description: "Access real-time market data, price trends, and neighborhood analytics to make informed investment decisions."
    }
  ];

  return (
    <section className="py-20 bg-estate-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-estate-neutral mb-4">
            Why Choose EstateEye?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive real estate solutions designed to make your 
            property journey smooth, secure, and successful across India.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-estate-neutral mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;