import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TreePine, Map, Trophy, MessageCircle, Camera, Search, AlertCircle, Wifi } from "lucide-react";

interface EmptyStateProps {
  type: "no_photos" | "no_map_results" | "no_challenges" | "no_messages" | "network_error" | "general_error";
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const stateConfig = {
  no_photos: {
    icon: Camera,
    title: "No Photos Yet",
    description: "Start contributing by uploading your first tree photo to get AI-powered analysis.",
    actionLabel: "Upload Photo",
    bgColor: "bg-primary/5",
    iconColor: "text-primary"
  },
  no_map_results: {
    icon: Map,
    title: "No Objects in This Area",
    description: "Enable different layers or zoom out to see more trees and environmental data.",
    actionLabel: "Adjust Filters",
    bgColor: "bg-tree-info/5",
    iconColor: "text-tree-info"
  },
  no_challenges: {
    icon: Trophy,
    title: "No Active Challenges",
    description: "Check back soon for new environmental challenges or create your own community initiative.",
    actionLabel: "Browse All",
    bgColor: "bg-tree-warning/5",
    iconColor: "text-tree-warning"
  },
  no_messages: {
    icon: MessageCircle,
    title: "Start the Conversation",
    description: "Ask TreeLLM about tree care, species identification, or urban forestry topics.",
    actionLabel: "Ask Question",
    bgColor: "bg-tree-healthy/5",
    iconColor: "text-tree-healthy"
  },
  network_error: {
    icon: Wifi,
    title: "Connection Issue",
    description: "Unable to connect to TreeLLM services. Check your internet connection and try again.",
    actionLabel: "Retry",
    bgColor: "bg-tree-danger/5",
    iconColor: "text-tree-danger"
  },
  general_error: {
    icon: AlertCircle,
    title: "Something Went Wrong", 
    description: "We encountered an unexpected error. Our team has been notified and is working on it.",
    actionLabel: "Try Again",
    bgColor: "bg-tree-danger/5",
    iconColor: "text-tree-danger"
  }
};

export default function EmptyStates({ 
  type, 
  title, 
  description, 
  actionLabel, 
  onAction 
}: EmptyStateProps) {
  const config = stateConfig[type];
  const Icon = config.icon;

  const handleAction = () => {
    onAction?.();
    console.log(`Empty state action: ${type}`);
  };

  return (
    <Card className="p-8 text-center max-w-md mx-auto" data-testid={`empty-state-${type}`}>
      <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${config.bgColor} flex items-center justify-center`}>
        <Icon className={`w-8 h-8 ${config.iconColor}`} />
      </div>
      
      <h3 className="text-lg font-semibold mb-2" data-testid="text-empty-title">
        {title || config.title}
      </h3>
      
      <p className="text-muted-foreground mb-6 text-sm" data-testid="text-empty-description">
        {description || config.description}
      </p>
      
      {(actionLabel || config.actionLabel) && (
        <Button 
          onClick={handleAction}
          className="px-6"
          data-testid="button-empty-action"
        >
          {actionLabel || config.actionLabel}
        </Button>
      )}
    </Card>
  );
}

// Specialized components for common use cases
export function NoPhotosState({ onUpload }: { onUpload?: () => void }) {
  return <EmptyStates type="no_photos" onAction={onUpload} />;
}

export function NoMapResultsState({ onAdjustFilters }: { onAdjustFilters?: () => void }) {
  return <EmptyStates type="no_map_results" onAction={onAdjustFilters} />;
}

export function NoChallengesState({ onBrowse }: { onBrowse?: () => void }) {
  return <EmptyStates type="no_challenges" onAction={onBrowse} />;
}

export function NetworkErrorState({ onRetry }: { onRetry?: () => void }) {
  return <EmptyStates type="network_error" onAction={onRetry} />;
}