import { Heart, MapPin, BedDouble, Bath, Square, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  id: string;
  title: string;
  price: string | number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  imageUrl: string;
  type: string;
  featured?: boolean;
  onFavorite?: (id: string) => void;
  isFavorite?: boolean;
}

const PropertyCard = ({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  imageUrl,
  type,
  featured = false,
  onFavorite,
  isFavorite = false
}: PropertyCardProps) => {
  return (
    <div className="group bg-gradient-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay Elements */}
        <div className="absolute top-4 left-4 flex gap-2">
          {featured && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground font-semibold">
              Featured
            </Badge>
          )}
          <Badge variant="outline" className="bg-white/90 text-estate-neutral border-0">
            {type}
          </Badge>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-4 right-4 bg-white/90 hover:bg-white transition-colors ${
            isFavorite ? 'text-red-500' : 'text-gray-600'
          }`}
          onClick={() => onFavorite?.(id)}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>

        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded-lg text-sm flex items-center gap-1">
          <Camera className="w-3 h-3" />
          12
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-estate-neutral group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </div>

        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <BedDouble className="w-4 h-4" />
              <span>{bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Square className="w-4 h-4" />
              <span>{area}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-estate-primary">
            {price}
          </div>
          <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;