import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";

const FeaturedProperties = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  // Mock data - replace with real API data
  const properties = [
    {
      id: "1",
      title: "Luxury 3BHK Apartment Gurgaon",
      price: "₹2.5 Crores",
      location: "Gurgaon, Haryana",
      bedrooms: 3,
      bathrooms: 3,
      area: "1,850 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      type: "Apartment",
      featured: true
    },
    {
      id: "2",
      title: "Modern 2BHK Flat Bangalore",
      price: "₹1.2 Crores",
      location: "Bangalore, Karnataka",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,200 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      type: "Flat",
      featured: true
    },
    {
      id: "3",
      title: "Spacious 4BHK Villa Noida",
      price: "₹3.8 Crores",
      location: "Noida, Uttar Pradesh",
      bedrooms: 4,
      bathrooms: 4,
      area: "2,800 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
      type: "Villa",
      featured: false
    },
    {
      id: "4",
      title: "Sea View 2BHK Apartment Mumbai",
      price: "₹4.5 Crores",
      location: "Mumbai, Maharashtra",
      bedrooms: 2,
      bathrooms: 2,
      area: "1,100 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      type: "Apartment",
      featured: false
    },
    {
      id: "5",
      title: "Duplex House Delhi",
      price: "₹6.2 Crores",
      location: "Delhi NCR",
      bedrooms: 5,
      bathrooms: 4,
      area: "3,200 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80",
      type: "House",
      featured: true
    },
    {
      id: "6",
      title: "Ready to Move 1BHK Flat",
      price: "₹45 Lakhs",
      location: "Pune, Maharashtra",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq ft",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
      type: "Flat",
      featured: false
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-estate-neutral mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked premium properties that offer 
            exceptional value and prime locations across India.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              {...property}
              onFavorite={handleFavorite}
              isFavorite={favorites.includes(property.id)}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="estate" size="lg" className="group">
            View All Properties
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;