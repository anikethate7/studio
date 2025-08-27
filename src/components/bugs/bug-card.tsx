"use client";

import type { Bug } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { modules, products } from "@/lib/data";
import { useState, useEffect } from "react";

interface BugCardProps {
  bug: Bug;
  onSelect: () => void;
}

export function BugCard({ bug, onSelect }: BugCardProps) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(new Date(bug.createdAt).toLocaleDateString());
  }, [bug.createdAt]);

  const getStatusVariant = (
    status: Bug["status"]
  ): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "New":
        return "default";
      case "Verified":
        return "secondary";
      case "Closed":
        return "outline";
      default:
        return "secondary";
    }
  };

  const product = products.find((p) => p.id === bug.productId);
  const module = modules.find((m) => m.id === bug.moduleId);

  return (
    <Card
      className="flex cursor-pointer flex-col transition-all hover:shadow-md hover:-translate-y-1"
      onClick={onSelect}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{bug.issueNo}</CardTitle>
            <Badge variant={getStatusVariant(bug.status)}>{bug.status}</Badge>
        </div>
        <CardDescription className="line-clamp-2 !mt-2">{bug.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-sm text-muted-foreground space-y-2">
            <div>
                <strong>Product:</strong> {product?.name || "N/A"}
            </div>
            <div>
                <strong>Module:</strong> {module?.name || "N/A"}
            </div>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground justify-between">
        <span>{bug.reporter.name}</span>
        <span>{formattedDate}</span>
      </CardFooter>
    </Card>
  );
}
