import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";

const ListProperty = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    city: '',
    state: 'Telangana',
    bedrooms: '',
    bathrooms: '',
    area: '',
    property_type: '',
    featured: false,
  });

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const amenitiesList = [
    'Swimming Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Clubhouse',
    'Play Area', 'Power Backup', 'Lift', 'Intercom', 'CCTV', 'Water Supply'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to list a property.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('properties')
        .insert({
          title: formData.title,
          description: formData.description,
          price: parseInt(formData.price),
          location: formData.location,
          city: formData.city,
          state: formData.state,
          bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
          bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
          area: formData.area ? parseInt(formData.area) : null,
          property_type: formData.property_type,
          featured: formData.featured,
          amenities: selectedAmenities,
          images: ['/placeholder.svg'],
          owner_id: user.id,
        });

      if (error) throw error;

      toast({
        title: "Property listed successfully!",
        description: "Your property has been added to our listings.",
      });

      navigate('/properties');
    } catch (error) {
      console.error('Error listing property:', error);
      toast({
        title: "Error",
        description: "Failed to list property. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    if (checked) {
      setSelectedAmenities([...selectedAmenities, amenity]);
    } else {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-estate-light/30">
        <Card className="max-w-md text-center">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-estate-neutral mb-4">
              Sign In Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to list your property on EstateEye.
            </p>
            <Button onClick={() => navigate('/auth')} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-estate-light/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="shadow-hover">
          <CardHeader>
            <CardTitle className="text-3xl text-estate-neutral">
              List Your Property
            </CardTitle>
            <p className="text-muted-foreground">
              Fill out the details below to list your property on EstateEye
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-estate-neutral">
                  Basic Information
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-estate-neutral mb-2">
                    Property Title *
                  </label>
                  <Input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Luxury 3BHK Apartment in Gachibowli"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-estate-neutral mb-2">
                    Description
                  </label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your property, its features, and what makes it special..."
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Property Type *
                    </label>
                    <Select value={formData.property_type} onValueChange={(value) => setFormData({...formData, property_type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select property type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="house">House</SelectItem>
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="villa">Villa</SelectItem>
                        <SelectItem value="flat">Flat</SelectItem>
                        <SelectItem value="plot">Plot</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Price (₹) *
                    </label>
                    <Input
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="e.g., 5000000"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Location Details */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-estate-neutral">
                  Location Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Location/Area *
                    </label>
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g., Gachibowli"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      City *
                    </label>
                    <Input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g., Hyderabad"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      State *
                    </label>
                    <Select value={formData.state} onValueChange={(value) => setFormData({...formData, state: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Telangana">Telangana</SelectItem>
                        <SelectItem value="Andhra Pradesh">Andhra Pradesh</SelectItem>
                        <SelectItem value="Karnataka">Karnataka</SelectItem>
                        <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                        <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Property Specifications */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-estate-neutral">
                  Property Specifications
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Bedrooms
                    </label>
                    <Input
                      name="bedrooms"
                      type="number"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      placeholder="e.g., 3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Bathrooms
                    </label>
                    <Input
                      name="bathrooms"
                      type="number"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      placeholder="e.g., 2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-estate-neutral mb-2">
                      Area (sq ft)
                    </label>
                    <Input
                      name="area"
                      type="number"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="e.g., 1500"
                    />
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-estate-neutral">
                  Amenities
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity}
                        checked={selectedAmenities.includes(amenity)}
                        onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                      />
                      <label htmlFor={amenity} className="text-sm text-estate-neutral">
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Property */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) => setFormData({...formData, featured: checked as boolean})}
                />
                <label htmlFor="featured" className="text-sm text-estate-neutral">
                  Mark as Featured Property (additional charges may apply)
                </label>
              </div>

              <div className="flex gap-4">
                <Button 
                  type="submit" 
                  className="flex-1"
                  disabled={loading}
                >
                  {loading ? "Listing Property..." : "List Property"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate('/')}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ListProperty;