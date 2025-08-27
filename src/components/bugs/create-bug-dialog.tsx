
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { products, modules } from "@/lib/data";
import { duplicateBugCheck, DuplicateBugCheckOutput } from "@/ai/flows/duplicate-bug-check";
import { Loader2, Sparkles, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const bugSchema = z.object({
  productId: z.string().min(1, "Product is required."),
  moduleId: z.string().min(1, "Module is required."),
  summary: z.string().min(10, "Summary must be at least 10 characters.").max(100),
  environment: z.enum(["Production", "Staging", "Development"]),
  stepsToReproduce: z.string().min(1, "Steps to reproduce are required."),
  expectedResult: z.string().min(1, "Expected result is required."),
  actualResult: z.string().min(1, "Actual result is required."),
  appVersion: z.string().optional(),
  attachmentLinks: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
});

interface CreateBugDialogProps {
    children: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    prefillData?: { productId: string; moduleId: string };
    onDialogClose?: () => void;
}

export function CreateBugDialog({ children, open, onOpenChange, prefillData, onDialogClose }: CreateBugDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  
  const handleOpenChange = (newOpen: boolean) => {
      if(onOpenChange) {
          onOpenChange(newOpen);
      } else {
          setIsDialogOpen(newOpen);
      }

      if(!newOpen && onDialogClose) {
        onDialogClose();
      }
  }

  const dialogOpenState = open ?? isDialogOpen;

  const form = useForm<z.infer<typeof bugSchema>>({
    resolver: zodResolver(bugSchema),
    defaultValues: {
      productId: "",
      moduleId: "",
      summary: "",
      stepsToReproduce: "",
      expectedResult: "",
      actualResult: "",
      environment: "Production",
      appVersion: "",
      attachmentLinks: "",
    },
  });
  
  useEffect(() => {
    if(prefillData && dialogOpenState) {
        form.reset({
            ...form.getValues(),
            productId: prefillData.productId,
            moduleId: prefillData.moduleId
        })
    }
  }, [prefillData, dialogOpenState, form])
  

  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<DuplicateBugCheckOutput | null>(null);

  const selectedProductId = form.watch("productId");

  const onSubmit = (values: z.infer<typeof bugSchema>) => {
    console.log(values);
    toast({
      title: "Bug Created!",
      description: "Your bug report has been successfully submitted.",
    });
    form.reset();
    setCheckResult(null);
    handleOpenChange(false);
  };
  
  const handleDuplicateCheck = async () => {
    const summary = form.getValues("summary");
    const stepsToReproduce = form.getValues("stepsToReproduce");
    if (!summary) {
        form.trigger("summary");
        return;
    }
    setIsChecking(true);
    setCheckResult(null);
    try {
        const result = await duplicateBugCheck({ summary, stepsToReproduce });
        setCheckResult(result);
    } catch (error) {
        console.error(error);
        toast({
            title: "Error",
            description: "Failed to check for duplicates.",
            variant: "destructive",
        })
    } finally {
        setIsChecking(false);
    }
  }

  return (
    <Dialog open={dialogOpenState} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl md:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Bug</DialogTitle>
          <DialogDescription>
            Fill out the details below to report a new bug.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="productId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a product" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {products.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="moduleId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Module</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} disabled={!selectedProductId}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a module" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {modules.filter(m => m.productId === selectedProductId).map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Summary</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., User cannot login with valid credentials" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="stepsToReproduce"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Steps to Reproduce</FormLabel>
                  <FormControl>
                    <Textarea placeholder="1. Go to login page&#10;2. Enter valid username and password&#10;3. Click login" {...field} rows={4}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="button" variant="outline" size="sm" onClick={handleDuplicateCheck} disabled={isChecking}>
                {isChecking ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Check for Duplicates
            </Button>

            {checkResult && (
                <Alert variant={checkResult.isDuplicate ? "destructive" : "default"}>
                    {checkResult.isDuplicate ? <Sparkles className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                    <AlertTitle>{checkResult.isDuplicate ? "Potential Duplicate Found!" : "Looks Unique!"}</AlertTitle>
                    <AlertDescription>
                        {checkResult.isDuplicate 
                            ? `Our AI is ${(checkResult.confidence * 100).toFixed(0)}% confident this might be a duplicate of: ${checkResult.similarBugIds.join(', ')}.`
                            : `Our AI didn't find any existing bugs that look similar.`}
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="expectedResult"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expected Result</FormLabel>
                    <FormControl><Textarea placeholder="User should be logged in successfully." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="actualResult"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Actual Result</FormLabel>
                    <FormControl><Textarea placeholder="An error message 'Invalid credentials' is shown." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="environment"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Environment</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select environment" /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Production">Production</SelectItem>
                            <SelectItem value="Staging">Staging</SelectItem>
                            <SelectItem value="Development">Development</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="appVersion"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>App Version</FormLabel>
                        <FormControl><Input placeholder="e.g., 2.3.1" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
             </div>
             <FormField
                control={form.control}
                name="attachmentLinks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Attachment Link</FormLabel>
                    <FormControl>
                      <Input placeholder="https://screenrec.com/v/example" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <DialogFooter>
              <Button type="submit">Create Bug</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
