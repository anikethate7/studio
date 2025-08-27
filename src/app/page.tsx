
"use client";

import type { Bug } from "@/types";
import { useState } from "react";
import AppSidebar from "@/components/layout/app-sidebar";
import Header from "@/components/layout/header";
import BugTrackerDashboard from "@/components/bugs/bug-tracker-dashboard";
import AnalyticsDashboard from "@/components/dashboard/analytics-dashboard";
import ProjectManagementDashboard from "@/components/projects/project-management-dashboard";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type View = "dashboard" | "analytics" | "projects";

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      router.push("/login");
    }
  }, [user, router]);
  
  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex flex-1 flex-col">
        <Header view={view} setView={setView} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {view === "dashboard" && (
            <BugTrackerDashboard
              onBugSelect={setSelectedBug}
              selectedBug={selectedBug}
            />
          )}
          {view === "analytics" && <AnalyticsDashboard />}
          {view === "projects" && <ProjectManagementDashboard />}
        </main>
      </div>
    </div>
  );
}
