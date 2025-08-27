
"use client";

import * as React from 'react';
import { Checkbox } from "@/components/ui/checkbox";
import type { Module } from '@/types';
import { cn } from '@/lib/utils';

interface ModuleWithChildren extends Module {
    children: ModuleWithChildren[];
}

interface ModuleSelectionTreeProps {
  modules: ModuleWithChildren[];
  selectedIds: string[];
  onSelectedIdsChange: (ids: string[]) => void;
  level?: number;
}

const getDescendantIds = (module: ModuleWithChildren): string[] => {
    let ids = [module.id];
    for (const child of module.children) {
        ids = [...ids, ...getDescendantIds(child)];
    }
    return ids;
};

export const ModuleSelectionTree: React.FC<ModuleSelectionTreeProps> = ({ 
    modules, 
    selectedIds, 
    onSelectedIdsChange,
    level = 0
}) => {

  const handleToggle = (moduleId: string, isChecked: boolean) => {
    const module = findModule(modules, moduleId);
    if (!module) return;

    const descendantIds = getDescendantIds(module);
    
    let newSelectedIds;
    if (isChecked) {
      newSelectedIds = [...new Set([...selectedIds, ...descendantIds])];
    } else {
      newSelectedIds = selectedIds.filter(id => !descendantIds.includes(id));
    }
    onSelectedIdsChange(newSelectedIds);
  };
  
  const findModule = (modulesToSearch: ModuleWithChildren[], id: string): ModuleWithChildren | undefined => {
    for (const module of modulesToSearch) {
      if (module.id === id) return module;
      const foundInChildren = findModule(module.children, id);
      if (foundInChildren) return foundInChildren;
    }
    return undefined;
  };

  return (
    <div className="space-y-2">
      {modules.map(module => {
        const isChecked = selectedIds.includes(module.id);
        const isIndeterminate = !isChecked && module.children.some(child => selectedIds.includes(child.id));

        return (
          <div key={module.id} style={{ marginLeft: `${level * 1.5}rem` }}>
            <div className="flex items-center space-x-2">
              <Checkbox
                id={module.id}
                checked={isChecked}
                onCheckedChange={(checked) => handleToggle(module.id, !!checked)}
                aria-label={`Select module ${module.name}`}
              />
              <label
                htmlFor={module.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {module.name}
              </label>
            </div>
            {module.children && module.children.length > 0 && (
              <div className={cn("mt-2", `ml-${level * 2}`)}>
                 <ModuleSelectionTree
                    modules={module.children}
                    selectedIds={selectedIds}
                    onSelectedIdsChange={onSelectedIdsChange}
                    level={level + 1}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
