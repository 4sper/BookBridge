import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { AppHeader } from "./_components/app-header";
import { MainSidebar } from "./_components/main-sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="sidebar" className="h-full">
        <MainSidebar />
      </Sidebar>
      <SidebarInset className="bg-secondary/50 min-h-screen">
        <AppHeader />
        <main className="p-4 sm:p-6 lg:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
