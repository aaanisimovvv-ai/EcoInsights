import { Home, Map, Camera, Trophy, MessageCircle, User, Settings, Shield } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import treeIcon from "@assets/generated_images/Tree_icon_illustration_abb50386.png";

// Navigation items for regular users
const userNavItems = [
  {
    title: "Главная",
    url: "/",
    icon: Home,
  },
  {
    title: "Карта",
    url: "/map",
    icon: Map,
  },
  {
    title: "Анализ фото",
    url: "/upload",
    icon: Camera,
  },
  {
    title: "Челленджи",
    url: "/challenges",
    icon: Trophy,
    badge: "3" // Active challenges count
  },
  {
    title: "Чат TreeLLM",
    url: "/chat",
    icon: MessageCircle,
  },
  {
    title: "Профиль",
    url: "/profile",
    icon: User,
  },
];

// Admin-only navigation items
const adminNavItems = [
  {
    title: "Модерация",
    url: "/admin/moderation",
    icon: Shield,
    badge: "12" // Pending items count
  },
  {
    title: "Настройки",
    url: "/admin/settings",
    icon: Settings,
  },
];

interface AppSidebarProps {
  isAdmin?: boolean;
}

export default function AppSidebar({ isAdmin = false }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8">
            <img src={treeIcon} alt="TreeLLM" className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-sidebar-primary">TreeLLM</h2>
            <p className="text-xs text-sidebar-foreground/70">Портал городского леса</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Навигация</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {userNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-testid={`sidebar-nav-${item.title.toLowerCase().replace(' ', '-')}`}>
                    <a href={item.url} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>Администрирование</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminNavItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild data-testid={`sidebar-admin-${item.title.toLowerCase()}`}>
                      <a href={item.url} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge variant="outline" className="bg-tree-warning/10 text-tree-warning text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src="" alt="User" />
            <AvatarFallback className="text-xs bg-sidebar-accent text-sidebar-accent-foreground">ЕА</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Елена Анисимова</p>
            <p className="text-xs text-sidebar-foreground/70 truncate">Уровень 12 • 2 850 очков</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}