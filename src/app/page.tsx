"use client";

import type { Bug } from "@/types";
import { useState } from "react";
import AppSidebar from "@/components/layout/app-sidebar";
import Header from "@/components/layout/header";
import BugTrackerDashboard from "@/components/bugs/bug-tracker-dashboard";
import AnalyticsDashboard from "@/components/dashboard/analytics-dashboard";

type View = "dashboard" | "analytics";

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar view={view} setView={setView} />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {view === "dashboard" && (
            <BugTrackerDashboard
              onBugSelect={setSelectedBug}
              selectedBug={selectedBug}
            />
          )}
          {view === "analytics" && <AnalyticsDashboard />}
        </main>
      </div>
    </div>
  );
}
