
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { products } from "@/lib/data";
import { CreateProjectDialog } from "./create-project-dialog";
import { FolderKanban, PlusCircle } from "lucide-react";

export default function ProjectManagementDashboard() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  // This would eventually come from state management/API
  const [projectList, setProjectList] = useState(products);

  const handleProjectCreated = (newProject: any) => {
    // In a real app, you'd update state from an API response
    // For now, just adding to the local list
    const newProduct = { ...newProject, id: `prod-${Date.now()}`};
    setProjectList(prev => [...prev, newProduct]);
  }

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Project Management</h2>
          <p className="text-muted-foreground">
            Here you can create new projects and manage existing ones.
          </p>
        </div>
        <CreateProjectDialog onProjectCreated={handleProjectCreated}>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create New Project
            </Button>
        </CreateProjectDialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projectList.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <FolderKanban className="h-6 w-6 text-primary" />
                    <CardTitle>{product.name}</CardTitle>
                </div>
                {/* Future actions can go here */}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {product.description || "No description available."}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
