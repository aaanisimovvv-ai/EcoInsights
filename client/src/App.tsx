import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import MobileBottomNav from "@/components/MobileBottomNav";
import ThemeToggle from "@/components/ThemeToggle";

// Pages
import Home from "@/pages/Home";
import MapPage from "@/pages/MapPage";
import UploadPage from "@/pages/UploadPage";
import ChallengesPage from "@/pages/ChallengesPage";
import ChatPage from "@/pages/ChatPage";
import ProfilePage from "@/pages/ProfilePage";
import AdminModerationPage from "@/pages/AdminModerationPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/map" component={MapPage} />
      <Route path="/upload" component={UploadPage} />
      <Route path="/challenges" component={ChallengesPage} />
      <Route path="/chat" component={ChatPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/admin/moderation" component={AdminModerationPage} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Custom sidebar width for TreeLLM
  const style = {
    "--sidebar-width": "20rem",       // 320px for better content
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full overflow-hidden">
            <AppSidebar isAdmin={true} />
            <div className="flex flex-col flex-1 min-w-0">
              {/* Header */}
              <header className="flex items-center justify-between p-3 md:p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shrink-0">
                <div className="flex items-center gap-2 md:gap-4 min-w-0">
                  <SidebarTrigger data-testid="button-sidebar-toggle" className="shrink-0" />
                  <div className="hidden md:block min-w-0">
                    <h1 className="text-lg font-semibold text-foreground">TreeLLM</h1>
                    <p className="text-sm text-muted-foreground">Портал мониторинга городских деревьев</p>
                  </div>
                </div>
                <ThemeToggle />
              </header>

              {/* Main Content */}
              <main className="flex-1 overflow-auto px-3 py-4 md:p-6 pb-20 md:pb-6">
                <Router />
              </main>
            </div>
          </div>
          
          {/* Mobile Bottom Navigation */}
          <MobileBottomNav />
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
