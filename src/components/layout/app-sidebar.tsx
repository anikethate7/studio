"use client";

import React from "react";
import { Bug, LayoutDashboard, BarChart3, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { products, modules, bugs } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Product, Module, Bug as BugType } from "@/types";

interface AppSidebarProps {
  view: "dashboard" | "analytics";
  setView: (view: "dashboard" | "analytics") => void;
}

const AppSidebar = ({ view, setView }: AppSidebarProps) => {
  return (
    <aside className="hidden h-screen w-72 flex-col border-r bg-card p-4 md:flex">
      <div className="flex items-center gap-2 px-2 py-4">
        <Bug className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold">BugSlayer</h1>
      </div>

      <nav className="mt-6 flex-1">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setView("dashboard")}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                view === "dashboard" && "bg-accent text-accent-foreground"
              )}
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => setView("analytics")}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                view === "analytics" && "bg-accent text-accent-foreground"
              )}
            >
              <BarChart3 className="h-5 w-5" />
              <span>Analytics</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="flex-1 overflow-auto">
        <h2 className="mb-2 px-3 text-sm font-semibold text-muted-foreground">
          Products
        </h2>
        <Accordion type="multiple" className="w-full">
          {products.map((product: Product) => {
            const productModules = modules.filter(
              (m) => m.productId === product.id
            );
            return (
              <AccordionItem value={product.id} key={product.id}>
                <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline hover:bg-accent rounded-md">
                  {product.name}
                </AccordionTrigger>
                <AccordionContent className="pl-4">
                  <Accordion type="multiple" className="w-full">
                    {productModules.map((module: Module) => {
                      const moduleBugs = bugs.filter(
                        (b) => b.moduleId === module.id
                      );
                      return (
                        <AccordionItem value={module.id} key={module.id}>
                          <AccordionTrigger className="py-2 text-xs hover:no-underline hover:bg-accent/50 rounded-md">
                            {module.name}
                          </AccordionTrigger>
                          <AccordionContent className="pl-4">
                            <ul className="space-y-1 py-1">
                              {moduleBugs.map((bug: BugType) => (
                                <li
                                  key={bug.id}
                                  className="flex items-center gap-2 rounded-md p-1.5 text-xs text-muted-foreground"
                                >
                                  <Bug size={14} className="text-destructive/70" />
                                  <span>{bug.issueNo}: {bug.summary}</span>
                                </li>
                              ))}
                               {moduleBugs.length === 0 && <li className="px-1.5 text-xs text-muted-foreground/70">No bugs</li>}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </aside>
  );
};

export default AppSidebar;
