import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Camera, MapPin, Share2, Calendar, Leaf, Award, Bell } from "lucide-react";

interface UserStats {
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalPhotos: number;
  verifiedTrees: number;
  challengesCompleted: number;
  contributionScore: number;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlockedAt: Date;
}

interface Activity {
  id: string;
  type: "photo" | "challenge" | "verification" | "badge";
  description: string;
  points: number;
  timestamp: Date;
  location?: string;
}

const mockUserStats: UserStats = {
  level: 12,
  currentXP: 2850,
  nextLevelXP: 3000,
  totalPhotos: 47,
  verifiedTrees: 23,
  challengesCompleted: 8,
  contributionScore: 95
}; //todo: remove mock functionality

const mockBadges: Badge[] = [
  {
    id: "1",
    name: "Tree Hunter",
    description: "Photographed 25+ different tree species",
    icon: "🏆",
    rarity: "rare",
    unlockedAt: new Date(2024, 2, 15)
  },
  {
    id: "2", 
    name: "Urban Explorer",
    description: "Documented trees in 10+ neighborhoods",
    icon: "🗺️",
    rarity: "epic",
    unlockedAt: new Date(2024, 1, 8)
  },
  {
    id: "3",
    name: "Green Guardian",
    description: "Completed first tree care challenge",
    icon: "🛡️",
    rarity: "common", 
    unlockedAt: new Date(2024, 0, 20)
  }
]; //todo: remove mock functionality

const mockRecentActivity: Activity[] = [
  {
    id: "1",
    type: "photo",
    description: "Added photo of Red Oak in Central Park",
    points: 50,
    timestamp: new Date(2024, 2, 20),
    location: "Central Park, NY"
  },
  {
    id: "2",
    type: "challenge", 
    description: "Completed 'Urban Photography' challenge",
    points: 200,
    timestamp: new Date(2024, 2, 18)
  },
  {
    id: "3",
    type: "verification",
    description: "Tree health assessment verified by expert",
    points: 100,
    timestamp: new Date(2024, 2, 15),
    location: "Brooklyn Bridge Park"
  }
]; //todo: remove mock functionality

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("overview");
  
  const progressPercent = (mockUserStats.currentXP / mockUserStats.nextLevelXP) * 100;
  
  const handleShare = () => {
    console.log("Share profile clicked");
  };

  const handleNotifications = () => {
    console.log("Notification settings clicked");
  };

  const rarityColors = {
    common: "bg-gray-100 text-gray-700 border-gray-200",
    rare: "bg-blue-100 text-blue-700 border-blue-200", 
    epic: "bg-purple-100 text-purple-700 border-purple-200",
    legendary: "bg-yellow-100 text-yellow-700 border-yellow-200"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <Avatar className="w-24 h-24">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="text-2xl bg-primary/10 text-primary">ЕА</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold mb-1" data-testid="text-username">Елена Анисимова</h1>
                <p className="text-muted-foreground">Tree Enthusiast • Joined March 2024</p>
              </div>
              
              <div className="flex gap-2 mt-4 md:mt-0">
                <Button variant="outline" size="sm" onClick={handleShare} data-testid="button-share-profile">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" onClick={handleNotifications} data-testid="button-notifications">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </Button>
              </div>
            </div>
            
            {/* Level Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Level {mockUserStats.level}</span>
                <span className="text-sm text-muted-foreground" data-testid="text-xp-progress">
                  {mockUserStats.currentXP.toLocaleString('ru-RU')} / {mockUserStats.nextLevelXP.toLocaleString('ru-RU')} очков
                </span>
              </div>
              <Progress value={progressPercent} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {(mockUserStats.nextLevelXP - mockUserStats.currentXP).toLocaleString('ru-RU')} очков до следующего уровня
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <Camera className="w-8 h-8 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold" data-testid="text-stat-photos">{mockUserStats.totalPhotos}</p>
          <p className="text-sm text-muted-foreground">Photos</p>
        </Card>
        
        <Card className="p-4 text-center">
          <Leaf className="w-8 h-8 mx-auto mb-2 text-tree-healthy" />
          <p className="text-2xl font-bold" data-testid="text-stat-verified">{mockUserStats.verifiedTrees}</p>
          <p className="text-sm text-muted-foreground">Verified</p>
        </Card>
        
        <Card className="p-4 text-center">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-tree-warning" />
          <p className="text-2xl font-bold" data-testid="text-stat-challenges">{mockUserStats.challengesCompleted}</p>
          <p className="text-sm text-muted-foreground">Challenges</p>
        </Card>
        
        <Card className="p-4 text-center">
          <Award className="w-8 h-8 mx-auto mb-2 text-tree-info" />
          <p className="text-2xl font-bold" data-testid="text-stat-score">{mockUserStats.contributionScore}</p>
          <p className="text-sm text-muted-foreground">Score</p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="badges" data-testid="tab-badges">Badges</TabsTrigger>
          <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Recent Achievements */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Recent Achievements</h3>
              <div className="space-y-3">
                {mockBadges.slice(0, 2).map((badge) => (
                  <div key={badge.id} className="flex items-center gap-3">
                    <div className="text-2xl">{badge.icon}</div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{badge.name}</p>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                    </div>
                    <Badge variant="outline" className={rarityColors[badge.rarity]}>
                      {badge.rarity}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contribution Summary */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">This Month</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Photos uploaded</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Trees verified</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Challenges joined</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Points earned</span>
                  <span className="font-medium text-primary">450</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="badges" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Earned Badges ({mockBadges.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockBadges.map((badge) => (
                <div 
                  key={badge.id} 
                  className="p-4 border rounded-lg hover-elevate"
                  data-testid={`badge-${badge.id}`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">{badge.icon}</div>
                    <h4 className="font-semibold mb-1">{badge.name}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{badge.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={rarityColors[badge.rarity]}>
                        {badge.rarity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {badge.unlockedAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
        
        <TabsContent value="activity" className="mt-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {mockRecentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-b-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'photo' ? 'bg-primary/10 text-primary' :
                    activity.type === 'challenge' ? 'bg-tree-warning/10 text-tree-warning' :
                    activity.type === 'verification' ? 'bg-tree-healthy/10 text-tree-healthy' :
                    'bg-muted'
                  }`}>
                    {activity.type === 'photo' && <Camera className="w-4 h-4" />}
                    {activity.type === 'challenge' && <Trophy className="w-4 h-4" />}
                    {activity.type === 'verification' && <Leaf className="w-4 h-4" />}
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-sm" data-testid={`activity-description-${activity.id}`}>
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {activity.timestamp.toLocaleDateString()}
                      </span>
                      {activity.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {activity.location}
                        </span>
                      )}
                      <Badge variant="outline" className="bg-tree-warning/10 text-tree-warning">
                        +{activity.points} pts
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}