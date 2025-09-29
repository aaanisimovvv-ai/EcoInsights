import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Map, Camera, Trophy, User } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const navItems: NavItem[] = [
  { id: "home", label: "Главная", icon: Home },
  { id: "map", label: "Карта", icon: Map },
  { id: "analyze", label: "Анализ", icon: Camera },
  { id: "challenges", label: "Челленджи", icon: Trophy, badge: "3" },
  { id: "profile", label: "Профиль", icon: User },
];

interface MobileBottomNavProps {
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

export default function MobileBottomNav({ 
  activeTab = "home", 
  onTabChange 
}: MobileBottomNavProps) {
  const [currentTab, setCurrentTab] = useState(activeTab);

  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    onTabChange?.(tabId);
    console.log(`Bottom nav tab selected: ${tabId}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 md:hidden">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={`relative flex-1 flex flex-col items-center gap-1 h-auto py-2 ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => handleTabClick(item.id)}
              data-testid={`mobile-nav-${item.id}`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
              
              {isActive && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
              )}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}