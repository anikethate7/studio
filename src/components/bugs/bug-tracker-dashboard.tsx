
"use client";

import { useState, useMemo, useEffect } from "react";
import type { Bug } from "@/types";
import { bugs as initialBugs, products, modules } from "@/lib/data";
import { BugCard } from "./bug-card";
import { BugDetailsSheet } from "./bug-details-sheet";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Search } from "lucide-react";

interface BugTrackerDashboardProps {
  selectedBug: Bug | null;
  onBugSelect: (bug: Bug | null) => void;
}

export default function BugTrackerDashboard({
  selectedBug,
  onBugSelect,
}: BugTrackerDashboardProps) {
  const [bugs, setBugs] = useState<Bug[]>(initialBugs);
  const [filters, setFilters] = useState({
    search: "",
    product: "all",
    module: "all",
    status: "all",
    region: "all",
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };
  
  const handleBugUpdate = (updatedBug: Bug) => {
    setBugs(currentBugs => currentBugs.map(b => b.id === updatedBug.id ? updatedBug : b));
    onBugSelect(updatedBug);
  }

  const filteredBugs = useMemo(() => {
    return bugs.filter((bug) => {
      const searchMatch =
        filters.search === "" ||
        bug.summary.toLowerCase().includes(filters.search.toLowerCase()) ||
        bug.issueNo.toLowerCase().includes(filters.search.toLowerCase());
      const productMatch =
        filters.product === "all" || bug.productId === filters.product;
      const moduleMatch =
        filters.module === "all" || bug.moduleId === filters.module;
      const statusMatch =
        filters.status === "all" || bug.status === filters.status;
      const regionMatch =
        filters.region === "all" || bug.region === filters.region;
      return (
        searchMatch && productMatch && moduleMatch && statusMatch && regionMatch
      );
    });
  }, [filters, bugs]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        <div className="relative sm:col-span-2 md:col-span-3 lg:col-span-2">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by summary or issue no..."
            className="pl-8"
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>
        <Select
          onValueChange={(value) => handleFilterChange("product", value)}
          defaultValue="all"
        >
          <SelectTrigger>
            <SelectValue placeholder="Product" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Products</SelectItem>
            {products.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          onValueChange={(value) => handleFilterChange("status", value)}
          defaultValue="all"
        >
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="New">New</SelectItem>
            <SelectItem value="Verified">Verified</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
        <Select
          onValueChange={(value) => handleFilterChange("region", value)}
          defaultValue="all"
        >
          <SelectTrigger>
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Regions</SelectItem>
            <SelectItem value="NA">NA</SelectItem>
            <SelectItem value="EU">EU</SelectItem>
            <SelectItem value="APAC">APAC</SelectItem>
            <SelectItem value="Global">Global</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredBugs.map((bug) => (
          <BugCard key={bug.id} bug={bug} onSelect={() => onBugSelect(bug)} />
        ))}
         {filteredBugs.length === 0 && (
          <div className="col-span-full text-center text-muted-foreground py-10">
            No bugs found matching your criteria.
          </div>
        )}
      </div>
      <BugDetailsSheet
        bug={selectedBug}
        isOpen={!!selectedBug}
        onOpenChange={(open) => !open && onBugSelect(null)}
        onBugUpdate={handleBugUpdate}
      />
    </div>
  );
}
