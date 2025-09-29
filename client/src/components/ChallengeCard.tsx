import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Clock, MapPin, Users, Star } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string;
  category: "photography" | "planting" | "care" | "education";
  difficulty: "easy" | "medium" | "hard";
  points: number;
  deadline: string;
  progress: number;
  maxProgress: number;
  participants: number;
  location?: string;
}

interface ChallengeCardProps {
  challenge: Challenge;
  onJoin?: (challengeId: string) => void;
  onViewDetails?: (challengeId: string) => void;
}

const categoryConfig = {
  photography: {
    icon: "📷",
    color: "bg-tree-info/10 text-tree-info border-tree-info/20",
    label: "фотография",
  },
  planting: {
    icon: "🌱",
    color: "bg-tree-healthy/10 text-tree-healthy border-tree-healthy/20",
    label: "посадка",
  },
  care: {
    icon: "🛡️", 
    color: "bg-tree-warning/10 text-tree-warning border-tree-warning/20",
    label: "уход",
  },
  education: {
    icon: "📚",
    color: "bg-purple-100 text-purple-700 border-purple-200",
    label: "обучение",
  },
};

const difficultyConfig = {
  easy: { stars: 1, color: "text-tree-healthy" },
  medium: { stars: 2, color: "text-tree-warning" },
  hard: { stars: 3, color: "text-tree-danger" },
};

export default function ChallengeCard({ challenge, onJoin, onViewDetails }: ChallengeCardProps) {
  const category = categoryConfig[challenge.category];
  const difficulty = difficultyConfig[challenge.difficulty];
  const progressPercent = (challenge.progress / challenge.maxProgress) * 100;
  const isCompleted = challenge.progress >= challenge.maxProgress;

  const handleJoin = () => {
    onJoin?.(challenge.id);
    console.log(`Joined challenge: ${challenge.id}`);
  };

  const handleViewDetails = () => {
    onViewDetails?.(challenge.id);
    console.log(`View challenge details: ${challenge.id}`);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`card-challenge-${challenge.id}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{category.icon}</div>
          <div>
            <h3 className="font-semibold text-lg" data-testid="text-challenge-title">
              {challenge.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className={category.color}>
                {category.label}
              </Badge>
              <div className="flex items-center gap-1">
                {[...Array(difficulty.stars)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 fill-current ${difficulty.color}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-tree-warning font-semibold">
            <Trophy className="w-4 h-4" />
            <span data-testid="text-challenge-points">{challenge.points}</span>
          </div>
          <p className="text-xs text-muted-foreground">очков</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground mb-4 text-sm" data-testid="text-challenge-description">
        {challenge.description}
      </p>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Прогресс</span>
          <span className="text-sm text-muted-foreground" data-testid="text-challenge-progress">
            {challenge.progress}/{challenge.maxProgress}
          </span>
        </div>
        <Progress 
          value={progressPercent} 
          className={`h-2 ${isCompleted ? "bg-tree-healthy/20" : ""}`}
        />
      </div>

      {/* Meta Information */}
      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        {challenge.deadline && (
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span data-testid="text-challenge-deadline">{challenge.deadline}</span>
          </div>
        )}
        {challenge.location && (
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span data-testid="text-challenge-location">{challenge.location}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span data-testid="text-challenge-participants">{challenge.participants}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {isCompleted ? (
          <Badge className="flex-1 justify-center py-2 bg-tree-healthy text-white">
            Завершено ✓
          </Badge>
        ) : (
          <>
            <Button 
              onClick={handleJoin} 
              className="flex-1" 
              size="sm"
              data-testid="button-join-challenge"
            >
              Присоединиться
            </Button>
            <Button 
              variant="outline" 
              onClick={handleViewDetails}
              size="sm"
              data-testid="button-challenge-details"
            >
              Подробности
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}