
"use client";
import Link from "next/link";
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import {
  Book,
  Home,
  Library,
  MessageSquare,
  Repeat,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { auth } from "@/lib/firebase";

export function MainSidebar() {
  const pathname = usePathname();
  const firebaseUser = auth.currentUser;

  const menuItems = [
    { href: "/browse", label: "Home", icon: Home },
    { href: "/library", label: "My Library", icon: Library },
    { href: "/activity", label: "Activity", icon: Repeat },
    { href: "/clubs", label: "Book Clubs", icon: MessageSquare },
    { href: "/community", label: "Community", icon: Users },
  ];

  const adminItems = [{ href: "/admin", label: "Disputes", icon: ShieldCheck }];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2" data-sidebar="header-content">
          <Logo className="w-6 h-6 text-primary" />
          <span className="text-lg font-bold font-headline">BookBridge</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
  {menuItems.map((item) => (
    <SidebarMenuItem key={item.href}>
      <Link href={item.href}>
        <SidebarMenuButton
          isActive={pathname.startsWith(item.href)}
          tooltip={item.label}
        >
          <item.icon />
          <span>{item.label}</span>
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  ))}
</SidebarMenu>
        <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarMenu>
            {adminItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                    <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                    >
                    <item.icon />
                    <span>{item.label}</span>
                    </SidebarMenuButton>
                </Link>
                </SidebarMenuItem>
            ))}
            </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings">
              <SidebarMenuButton
                isActive={pathname === "/settings"}
                tooltip="Settings"
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/profile">
              <SidebarMenuButton
                isActive={pathname === "/profile"}
                size="lg"
                className="h-auto"
                tooltip={
  firebaseUser?.displayName ||
  firebaseUser?.email?.split("@")[0] ||
  "User"
}
              >
                <Avatar className="size-8">
                  <AvatarFallback>
  {(
    firebaseUser?.displayName?.charAt(0) ||
    firebaseUser?.email?.charAt(0) ||
    "U"
  ).toUpperCase()}
</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">
  {firebaseUser?.displayName ||
    firebaseUser?.email?.split("@")[0] ||
    "User"}
</span>
                  <span className="text-xs text-muted-foreground">
                    View Profile
                  </span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
