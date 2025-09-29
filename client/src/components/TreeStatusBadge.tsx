import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

export type TreeStatus = "healthy" | "warning" | "danger" | "info";

interface TreeStatusBadgeProps {
  status: TreeStatus;
  className?: string;
}

const statusConfig = {
  healthy: {
    icon: CheckCircle,
    label: "Здоровое",
    className: "bg-tree-healthy/10 text-tree-healthy border-tree-healthy/20 hover:bg-tree-healthy/20",
  },
  warning: {
    icon: AlertTriangle,
    label: "Требует внимания",
    className: "bg-tree-warning/10 text-tree-warning border-tree-warning/20 hover:bg-tree-warning/20",
  },
  danger: {
    icon: XCircle,
    label: "Критическое",
    className: "bg-tree-danger/10 text-tree-danger border-tree-danger/20 hover:bg-tree-danger/20",
  },
  info: {
    icon: Info,
    label: "Информация",
    className: "bg-tree-info/10 text-tree-info border-tree-info/20 hover:bg-tree-info/20",
  },
};

export default function TreeStatusBadge({ status, className = "" }: TreeStatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge 
      variant="outline" 
      className={`${config.className} ${className}`}
      data-testid={`badge-tree-status-${status}`}
    >
      <Icon className="w-3 h-3 mr-1" />
      {config.label}
    </Badge>
  );
}