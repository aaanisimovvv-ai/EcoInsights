import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import ChallengeCard from "@/components/ChallengeCard";
import { Search, Filter, Trophy, Users, Calendar } from "lucide-react";

const mockChallenges = [
  {
    id: "1",
    title: "Urban Tree Photography",
    description: "Take photos of 5 different tree species in your neighborhood",
    category: "photography" as const,
    difficulty: "easy" as const,
    points: 100,
    deadline: "3 days left",
    progress: 3,
    maxProgress: 5,
    participants: 847,
    location: "Citywide"
  },
  {
    id: "2", 
    title: "Community Planting Day",
    description: "Participate in local tree planting initiative",
    category: "planting" as const,
    difficulty: "medium" as const,
    points: 250,
    deadline: "1 week left",
    progress: 0,
    maxProgress: 1,
    participants: 156,
    location: "Central Park"
  },
  {
    id: "3",
    title: "Tree Care Expert",
    description: "Complete advanced tree health assessment course",
    category: "education" as const,
    difficulty: "hard" as const,
    points: 500,
    deadline: "2 weeks left", 
    progress: 7,
    maxProgress: 10,
    participants: 89,
  },
  {
    id: "4",
    title: "Neighborhood Watch",
    description: "Monitor and report on 10 trees in your area for a month",
    category: "care" as const,
    difficulty: "medium" as const,
    points: 300,
    deadline: "1 month left",
    progress: 2,
    maxProgress: 10,
    participants: 234,
    location: "Local area"
  }
]; //todo: remove mock functionality

export default function ChallengesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filteredChallenges = mockChallenges.filter(challenge => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || challenge.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === "all" || challenge.difficulty === difficultyFilter;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-2">Эко-челленджи</h1>
          <p className="text-muted-foreground">Присоединяйтесь к общественным вызовам и зарабатывайте значки за экологический вклад</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="bg-tree-warning/10 text-tree-warning">
            <Trophy className="w-3 h-3 mr-1" />
            3 Активных
          </Badge>
          <Badge variant="outline" className="bg-tree-info/10 text-tree-info">
            <Users className="w-3 h-3 mr-1" />
            1,326 Участников
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск челленджей..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-challenges"
            />
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48" data-testid="select-category-filter">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="photography">Photography</SelectItem>
              <SelectItem value="planting">Planting</SelectItem>
              <SelectItem value="care">Tree Care</SelectItem>
              <SelectItem value="education">Education</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger className="w-48" data-testid="select-difficulty-filter">
              <SelectValue placeholder="All Difficulties" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Difficulties</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Challenge Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChallenges.map(challenge => (
          <ChallengeCard 
            key={challenge.id} 
            challenge={challenge}
          />
        ))}
      </div>

      {/* Stats Footer */}
      <Card className="p-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-tree-healthy mb-1">1,847</div>
            <p className="text-sm text-muted-foreground">Photos Submitted</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-tree-warning mb-1">423</div>
            <p className="text-sm text-muted-foreground">Trees Planted</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-tree-info mb-1">89</div>
            <p className="text-sm text-muted-foreground">Challenges Completed</p>
          </div>
        </div>
      </Card>
    </div>
  );
}