import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Home, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-home.jpg";

const Hero = () => {
  return (
    <div className="relative min-h-[80vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your Dream 
              <span className="block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Home
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Discover the perfect property from our curated collection of premium homes, 
              apartments, and commercial spaces across India's prime locations.
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl animate-slide-in">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Enter Delhi, Mumbai, Bangalore or your area" 
                  className="pl-10 h-12 text-lg border-0 bg-gray-50"
                />
              </div>
              
              <Select>
                <SelectTrigger className="lg:w-48 h-12 border-0 bg-gray-50">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="flat">Flat</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="lg:w-48 h-12 border-0 bg-gray-50">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-50l">₹0 - ₹50 Lakhs</SelectItem>
                  <SelectItem value="50l-1cr">₹50 Lakhs - ₹1 Crore</SelectItem>
                  <SelectItem value="1cr-2cr">₹1 Crore - ₹2 Crores</SelectItem>
                  <SelectItem value="2cr+">₹2 Crores+</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="hero" size="lg" className="lg:w-auto w-full h-12">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 animate-fade-in">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3 mx-auto">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white">1,00,000+</div>
              <div className="text-gray-300">Properties Listed</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3 mx-auto">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-gray-300">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3 mx-auto">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white">100+</div>
              <div className="text-gray-300">Cities Covered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;