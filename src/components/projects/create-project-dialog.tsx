
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { modules as globalModules } from "@/lib/data";
import type { Module } from "@/types";
import { ModuleSelectionTree } from "./module-selection-tree";
import { ScrollArea } from "../ui/scroll-area";


const projectSchema = z.object({
  name: z.string().min(3, "Project name must be at least 3 characters."),
  description: z.string().optional(),
  selectedModuleIds: z.array(z.string()).min(1, "Please select at least one module."),
});

interface CreateProjectDialogProps {
  children: React.ReactNode;
  onProjectCreated: (newProject: z.infer<typeof projectSchema>) => void;
}

const buildModuleTree = (modules: Module[], parentId: string | null = null): (Module & { children: Module[] })[] => {
    return modules
      .filter((module) => module.parentId === parentId)
      .map((module) => ({
        ...module,
        children: buildModuleTree(modules, module.id),
      }));
};
  
const moduleTree = buildModuleTree(globalModules.filter(m => m.productId === 'prod-1'));


export function CreateProjectDialog({ children, onProjectCreated }: CreateProjectDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      selectedModuleIds: globalModules.filter(m => m.productId === 'prod-1').map(m => m.id),
    },
  });

  useEffect(() => {
    if (isOpen) {
        form.reset({
            name: "",
            description: "",
            selectedModuleIds: globalModules.filter(m => m.productId === 'prod-1').map(m => m.id),
        });
    }
  }, [isOpen, form]);

  const onSubmit = (values: z.infer<typeof projectSchema>) => {
    onProjectCreated(values);
    toast({
      title: "Project Created!",
      description: `The project "${values.name}" has been successfully created.`,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            Fill out the details to create a new project. Select the modules to include.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Betway-UK" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of the project." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
                control={form.control}
                name="selectedModuleIds"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Modules</FormLabel>
                        <FormControl>
                           <ScrollArea className="h-72 w-full rounded-md border p-4">
                             <ModuleSelectionTree
                                modules={moduleTree}
                                selectedIds={field.value}
                                onSelectedIdsChange={field.onChange}
                                />
                           </ScrollArea>
                        </FormControl>
                         <FormMessage />
                    </FormItem>
                )}
            />

            <DialogFooter>
              <Button type="submit">Create Project</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
