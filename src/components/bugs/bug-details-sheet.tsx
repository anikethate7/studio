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
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface BugDetailsSheetProps {
  bug: Bug | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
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

export function BugDetailsSheet({ bug, isOpen, onOpenChange }: BugDetailsSheetProps) {
  if (!bug) return null;

  const product = products.find((p) => p.id === bug.productId);
  const module = modules.find((m) => m.id === bug.moduleId);

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0">
        <ScrollArea className="h-full">
            <div className="p-6">
                <SheetHeader className="mb-4">
                    <div className="flex justify-between items-center">
                        <SheetTitle className="text-2xl">{bug.issueNo}</SheetTitle>
                        <Badge>{bug.status}</Badge>
                    </div>
                    <SheetDescription className="!mt-2">{bug.summary}</SheetDescription>
                </SheetHeader>
                
                <Separator className="my-4" />

                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Details</h3>
                    <div className="divide-y rounded-md border">
                        <DetailItem label="Product" value={product?.name} />
                        <DetailItem label="Module" value={module?.name} />
                        <DetailItem label="App Version" value={bug.appVersion} />
                        <DetailItem label="Environment" value={bug.environment} />
                        <DetailItem label="Region" value={bug.region} />
                        <DetailItem label="Device" value={bug.device} />
                        <DetailItem label="Reporter" value={bug.reporter.name} />
                        <DetailItem label="Created At" value={new Date(bug.createdAt).toLocaleString()} />
                    </div>

                    <h3 className="text-lg font-semibold">Reproduction</h3>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Steps to Reproduce</h4>
                        <PreformattedText text={bug.stepsToReproduce} />
                     </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Expected Result</h4>
                         <PreformattedText text={bug.expectedResult} />
                     </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-muted-foreground">Actual Result</h4>
                         <PreformattedText text={bug.actualResult} />
                     </div>

                    {bug.attachmentLinks && bug.attachmentLinks.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Attachments</h3>
                             <div className="space-y-2">
                                {bug.attachmentLinks.map((link, index) => (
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
