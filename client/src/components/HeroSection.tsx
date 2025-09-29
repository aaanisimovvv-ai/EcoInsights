import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Map, Trophy, Leaf, Search, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/Urban_park_hero_background_7dc929c6.png";

export default function HeroSection() {
  return (
    <div className="relative">
      {/* Hero Background */}
      <div className="relative h-[500px] overflow-hidden rounded-lg">
        <img 
          src={heroImage} 
          alt="Urban park with trees"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <div className="max-w-2xl px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-hero-title">
              Help Your City Become Greener
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90" data-testid="text-hero-subtitle">
              Upload tree photos, get AI advice, and participate in eco-challenges
            </p>
            
            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-tree-forest" data-testid="button-upload-photo">
                <Camera className="w-5 h-5 mr-2" />
                Upload Tree Photo
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" data-testid="button-open-map">
                <Map className="w-5 h-5 mr-2" />
                Open Map
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" data-testid="button-join-challenges">
                <Trophy className="w-5 h-5 mr-2" />
                Join Challenges
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 hover-elevate" data-testid="card-feature-ai">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold ml-4">AI Tree Analysis</h3>
          </div>
          <p className="text-muted-foreground">
            Get instant species identification and health assessment using advanced AI technology
          </p>
        </Card>

        <Card className="p-6 hover-elevate" data-testid="card-feature-map">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-tree-info/10 flex items-center justify-center">
              <Map className="w-6 h-6 text-tree-info" />
            </div>
            <h3 className="text-lg font-semibold ml-4">Interactive Map</h3>
          </div>
          <p className="text-muted-foreground">
            Explore tree locations, problem areas, and recommended planting zones
          </p>
        </Card>

        <Card className="p-6 hover-elevate" data-testid="card-feature-gamification">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-tree-warning/10 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-tree-warning" />
            </div>
            <h3 className="text-lg font-semibold ml-4">Eco Challenges</h3>
          </div>
          <p className="text-muted-foreground">
            Earn badges and compete with other citizens in environmental challenges
          </p>
        </Card>
      </div>

      {/* How It Works Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-how-it-works">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Upload Photo</h3>
            <p className="text-muted-foreground">Take a photo of any tree in your city</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Get AI Analysis</h3>
            <p className="text-muted-foreground">Receive species identification and health assessment</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Take Action</h3>
            <p className="text-muted-foreground">Follow care recommendations and earn eco-points</p>
          </div>
        </div>
      </div>
    </div>
  );
}