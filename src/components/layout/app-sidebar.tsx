
"use client";

import React, { useState } from "react";
import { Bug, PlusCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { products, modules, bugs } from "@/lib/data";
import type { Product, Module as ModuleType } from "@/types";
import { CreateBugDialog } from "../bugs/create-bug-dialog";

interface ModuleWithChildren extends ModuleType {
  children?: ModuleWithChildren[];
}

const buildModuleTree = (modules: ModuleType[], parentId: string | null = null): ModuleWithChildren[] => {
  return modules
    .filter((module) => module.parentId === parentId)
    .map((module) => ({
      ...module,
      children: buildModuleTree(modules, module.id),
    }));
};

interface ModuleAccordionProps {
    modules: ModuleWithChildren[];
    onAddBug: (productId: string, moduleId: string) => void;
}

const ModuleAccordion: React.FC<ModuleAccordionProps> = ({ modules, onAddBug }) => {
  if (!modules || modules.length === 0) {
    return null;
  }

  const isLeaf = (module: ModuleWithChildren) => !module.children || module.children.length === 0;

  return (
    <Accordion type="multiple" className="w-full">
      {modules.map((module) => (
        <AccordionItem value={module.id} key={module.id}>
          <AccordionTrigger className="py-2 text-xs hover:no-underline hover:bg-accent/50 rounded-md">
            <div className="flex items-center justify-between w-full">
                <span>{module.name}</span>
                {isLeaf(module) && (
                     <button
                        onClick={(e) => {
                            e.stopPropagation(); // prevent accordion from toggling
                            onAddBug(module.productId, module.id)
                        }}
                        className="p-1 text-muted-foreground hover:text-foreground"
                        aria-label={`Add bug to ${module.name}`}
                        >
                        <PlusCircle size={14} />
                    </button>
                )}
            </div>
          </AccordionTrigger>
          <AccordionContent className="pl-4">
             {isLeaf(module) ? (
                 <ul className="space-y-1 py-1">
                    {bugs.filter(b => b.moduleId === module.id).map(bug => (
                         <li
                            key={bug.id}
                            className="flex items-center gap-2 rounded-md p-1.5 text-xs text-muted-foreground"
                            >
                            <Bug size={14} className="text-destructive/70" />
                            <span>{bug.issueNo}: {bug.summary}</span>
                        </li>
                    ))}
                    {bugs.filter(b => b.moduleId === module.id).length === 0 && (
                        <li className="px-1.5 text-xs text-muted-foreground/70">No bugs</li>
                    )}
                 </ul>
             ) : (
                <ModuleAccordion modules={module.children!} onAddBug={onAddBug} />
             )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};


const AppSidebar = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [prefillData, setPrefillData] = useState<{ productId: string, moduleId: string } | null>(null);

  const handleAddBug = (productId: string, moduleId: string) => {
    setPrefillData({ productId, moduleId });
    setDialogOpen(true);
  }

  const productTree = products.map(product => ({
      ...product,
      modules: buildModuleTree(modules.filter(m => m.productId === product.id))
  }));

  return (
    <>
    <aside className="hidden h-screen w-72 flex-col border-r bg-card p-4 md:flex">
      <div className="flex items-center gap-2 px-2 py-4">
        <Bug className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold">BugSlayer</h1>
      </div>

      <div className="flex-1 overflow-auto mt-6">
        <h2 className="mb-2 px-3 text-sm font-semibold text-muted-foreground">
          Products
        </h2>
        <Accordion type="multiple" className="w-full">
          {productTree.map((product) => {
            return (
              <AccordionItem value={product.id} key={product.id}>
                <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline hover:bg-accent rounded-md">
                  {product.name}
                </AccordionTrigger>
                <AccordionContent className="pl-4">
                  <ModuleAccordion modules={product.modules} onAddBug={handleAddBug} />
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </aside>
    <CreateBugDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        prefillData={prefillData ?? undefined}
        onDialogClose={() => setPrefillData(null)}
    >
        {/* This is a dummy trigger, the dialog is controlled by state */}
        <div />
    </CreateBugDialog>
    </>
  );
};

export default AppSidebar;
