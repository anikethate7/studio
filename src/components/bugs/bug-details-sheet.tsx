
"use client";

import type { Bug } from "@/types";
import { products, modules } from "@/lib/data";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";


interface BugDetailsSheetProps {
  bug: Bug | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onBugUpdate: (updatedBug: Bug) => void;
}

const DetailItem = ({ label, value }: { label: string; value?: React.ReactNode }) => (
  <div className="grid grid-cols-3 gap-2 py-2">
    <dt className="font-semibold text-muted-foreground">{label}</dt>
    <dd className="col-span-2 text-foreground">{value || "N/A"}</dd>
  </div>
);

const PreformattedText = ({ text }: { text?: string }) => (
    <pre className="w-full whitespace-pre-wrap rounded-md bg-secondary p-3 font-sans text-sm">
      {text || "N/A"}
    </pre>
  );

export function BugDetailsSheet({ bug, isOpen, onOpenChange, onBugUpdate }: BugDetailsSheetProps) {
  const { user } = useAuth();
  const [currentBug, setCurrentBug] = useState(bug);
  const { toast } = useToast();

  useEffect(() => {
    if (bug) {
      setCurrentBug(bug);
    }
  }, [bug]);

  const canEditStatus = user?.role === 'Team Lead' || user?.role === 'Admin';

  const handleStatusChange = (newStatus: Bug["status"]) => {
    if (currentBug) {
        const updatedBug = { ...currentBug, status: newStatus };
        setCurrentBug(updatedBug);
        onBugUpdate(updatedBug);
        toast({
            title: "Status Updated",
            description: `Bug ${currentBug.issueNo} status changed to ${newStatus}.`
        })
    }
  }

  if (!currentBug) {
    return null; // Don't render if there's no bug
  }

  const product = products.find((p) => p.id === currentBug.productId);
  const module = modules.find((m) => m.id === currentBug.moduleId);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0">
        <ScrollArea className="h-full">
            <div className="p-6">
                <SheetHeader className="mb-4">
                    <div className="flex justify-between items-start">
                        <SheetTitle className="text-2xl">{currentBug.issueNo}</SheetTitle>
                        {canEditStatus ? (
                             <Select onValueChange={handleStatusChange} defaultValue={currentBug.status}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Change status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="New">New</SelectItem>
                                    <SelectItem value="Verified">Verified</SelectItem>
                                    <SelectItem value="In Progress">In Progress</SelectItem>
                                    <SelectItem value="Closed">Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        ) : (
                            <Badge>{currentBug.status}</Badge>
                        )}
                    </div>
                    <SheetDescription className="!mt-2">{currentBug.summary}</SheetDescription>
                </SheetHeader>
                
                <Separator className="my-4" />

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Details</h3>
                    <div className="divide-y rounded-md border">
                        <DetailItem label="Product" value={product?.name} />
                        <DetailItem label="Module" value={module?.name} />
                        <DetailItem label="App Version" value={currentBug.appVersion} />
                        <DetailItem label="Environment" value={currentBug.environment} />
                        <DetailItem label="Region" value={currentBug.region} />
                        <DetailItem label="Device" value={currentBug.device} />
                        <DetailItem label="Reporter" value={currentBug.reporter.name} />
                        <DetailItem label="Created At" value={new Date(currentBug.createdAt).toLocaleString()} />
                    </div>

                    <h3 className="text-lg font-semibold">Reproduction</h3>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Steps to Reproduce</h4>
                        <PreformattedText text={currentBug.stepsToReproduce} />
                     </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Expected Result</h4>
                         <PreformattedText text={currentBug.expectedResult} />
                     </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Actual Result</h4>
                         <PreformattedText text={currentBug.actualResult} />
                     </div>

                    {currentBug.attachmentLinks && currentBug.attachmentLinks.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Attachments</h3>
                             <div className="space-y-2">
                                {currentBug.attachmentLinks.map((link, index) => (
                                <Link
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    key={index}
                                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                                >
                                    <ExternalLink size={16} />
                                    <span>{link}</span>
                                </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
