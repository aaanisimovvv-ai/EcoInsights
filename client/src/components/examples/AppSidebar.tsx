import AppSidebar from '../AppSidebar'
import { SidebarProvider } from "@/components/ui/sidebar"

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-[600px] w-full">
        <AppSidebar />
        <main className="flex-1 p-6 bg-background">
          <h3 className="text-lg font-semibold mb-4">Main Content Area</h3>
          <p className="text-muted-foreground">This is where the main application content would appear.</p>
        </main>
      </div>
    </SidebarProvider>
  )
}