'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles, Copy, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { tailorPortfolioAction } from '@/app/actions';
import type { TailorPortfolioToJobOutput } from '@/ai/flows/tailor-portfolio-to-job';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '../ui/scroll-area';

interface AITailorDialogProps {
  initialSummary: string;
  initialSkills: string;
  experienceSummary: string;
}

const formSchema = z.object({
  jobDescription: z.string().min(50, 'Please provide a more detailed job description (at least 50 characters).'),
});

export function AITailorDialog({ initialSummary, initialSkills, experienceSummary }: AITailorDialogProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [result, setResult] = useState<TailorPortfolioToJobOutput | null>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<'' | 'skills' | 'summary'>('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await tailorPortfolioAction({
        jobDescription: values.jobDescription,
        currentSkills: initialSkills,
        experienceSummary: experienceSummary,
      });

      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error,
        });
        return;
      }
      setResult(data);
    });
  };

  const handleCopy = (text: string, type: 'skills' | 'summary') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          AI Tailor Portfolio
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            AI-Powered Portfolio Tailoring
          </DialogTitle>
          <DialogDescription>
            Paste a job description below, and our AI will suggest tailored skills and a summary to match.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-6">
          <div className="space-y-4">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="jobDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste the full job description here..."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Button type="submit" disabled={isPending} className="w-full">
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Tailoring...
                    </>
                  ) : (
                    'Generate Tailored Content'
                  )}
                </Button>
              </form>
            </Form>

            {result && (
              <div className="space-y-4 pt-4">
                <Separator />
                <h3 className="text-lg font-semibold">AI Suggestions</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold">Tailored Skills</h4>
                      <Button variant="ghost" size="icon" onClick={() => handleCopy(result.tailoredSkills, 'skills')}>
                        {copied === 'skills' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-md">{result.tailoredSkills}</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold">Tailored Experience Summary</h4>
                      <Button variant="ghost" size="icon" onClick={() => handleCopy(result.tailoredExperienceSummary, 'summary')}>
                        {copied === 'summary' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-md">{result.tailoredExperienceSummary}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
