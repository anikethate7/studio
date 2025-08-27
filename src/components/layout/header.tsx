
"use client";
import {
  Bug,
  LayoutDashboard,
  BarChart3,
  PanelLeft,
  PlusCircle,
  LogOut,
  FolderKanban,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import AppSidebar from "./app-sidebar";
import { CreateBugDialog } from "../bugs/create-bug-dialog";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";

type View = "dashboard" | "analytics" | "projects";

interface HeaderProps {
    view: View;
    setView: (view: View) => void;
}

export default function Header({ view, setView }: HeaderProps) {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const handleLogout = () => {
      logout();
      router.push('/login');
  }

  const navItems = [
      { name: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["Tester", "Team Lead", "Admin"]},
      { name: "analytics", label: "Analytics", icon: BarChart3, roles: ["Team Lead", "Admin"]},
      { name: "projects", label: "Manage Projects", icon: FolderKanban, roles: ["Team Lead", "Admin"]},
  ]

  const availableNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs p-0">
          <AppSidebar />
        </SheetContent>
      </Sheet>
      
      <nav className="hidden font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        {availableNavItems.map(item => (
             <button
              key={item.name}
              onClick={() => setView(item.name as View)}
              className={cn(
                "flex w-full items-center gap-2 transition-colors hover:text-foreground",
                view === item.name ? "text-foreground" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
        ))}
      </nav>

      <div className="flex items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        { (user.role === 'Tester' || user.role === 'Team Lead' || user.role === 'Admin') && (
            <CreateBugDialog>
            <Button size="sm" className="gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Create Bug
                </span>
            </Button>
            </CreateBugDialog>
        )}
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Image
              src={user.avatarUrl}
              width={36}
              height={36}
              alt="Avatar"
              className="overflow-hidden rounded-full"
              data-ai-hint="user avatar"
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account ({user.role})</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Logout</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      </div>
    </header>
  );
}
