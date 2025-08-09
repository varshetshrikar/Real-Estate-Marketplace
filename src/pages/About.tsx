import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, TrendingUp, Shield } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "50,000+" },
    { icon: TrendingUp, label: "Properties Sold", value: "15,000+" },
    { icon: Award, label: "Years Experience", value: "10+" },
    { icon: Shield, label: "Verified Listings", value: "100%" },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/placeholder.svg",
      description: "15+ years in real estate with expertise in luxury properties"
    },
    {
      name: "Priya Sharma",
      role: "Head of Sales",
      image: "/placeholder.svg",
      description: "Expert in residential properties across South India"
    },
    {
      name: "Amit Patel",
      role: "Commercial Director",
      image: "/placeholder.svg",
      description: "Specializes in commercial real estate and investments"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About EstateEye</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            We're India's leading real estate platform, connecting property seekers 
            with their dream homes across major cities. Our mission is to make property 
            transactions transparent, efficient, and hassle-free.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-estate-neutral mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-estate-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-estate-neutral mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 2014, EstateEye began with a simple vision: to revolutionize 
                  the way people buy, sell, and rent properties in India. We recognized 
                  the challenges faced by both property seekers and owners in the traditional 
                  real estate market.
                </p>
                <p>
                  Starting from Hyderabad, we've expanded our services across major Indian 
                  cities, helping thousands of families find their perfect homes and 
                  investors discover lucrative opportunities.
                </p>
                <p>
                  Today, we're proud to be one of India's most trusted real estate platforms, 
                  with a commitment to transparency, innovation, and customer satisfaction 
                  that drives everything we do.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/placeholder.svg" 
                alt="Our Office" 
                className="w-full h-96 object-cover rounded-2xl shadow-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-estate-neutral mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our experienced professionals are dedicated to helping you 
              achieve your real estate goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center shadow-card hover:shadow-hover transition-all duration-300">
                <CardContent className="p-8">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-estate-neutral mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-estate-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-estate-neutral mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide us in everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-estate-neutral mb-3">
                  Transparency
                </h3>
                <p className="text-muted-foreground">
                  We believe in complete transparency in all our dealings, 
                  ensuring you have all the information needed to make informed decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-estate-neutral mb-3">
                  Customer First
                </h3>
                <p className="text-muted-foreground">
                  Our customers are at the heart of everything we do. 
                  We strive to exceed expectations and build lasting relationships.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-estate-neutral mb-3">
                  Innovation
                </h3>
                <p className="text-muted-foreground">
                  We continuously innovate and adopt new technologies 
                  to improve the real estate experience for everyone.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;