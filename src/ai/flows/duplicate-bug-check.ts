'use server';

/**
 * @fileOverview A duplicate bug check AI agent.
 *
 * - duplicateBugCheck - A function that handles the duplicate bug check process.
 * - DuplicateBugCheckInput - The input type for the duplicateBugCheck function.
 * - DuplicateBugCheckOutput - The return type for the duplicateBugCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DuplicateBugCheckInputSchema = z.object({
  summary: z.string().describe('The summary of the bug.'),
  stepsToReproduce: z.string().describe('The steps to reproduce the bug.'),
});
export type DuplicateBugCheckInput = z.infer<typeof DuplicateBugCheckInputSchema>;

const DuplicateBugCheckOutputSchema = z.object({
  isDuplicate: z.boolean().describe('Whether or not the bug is a duplicate.'),
  confidence: z.number().describe('The confidence level that the bug is a duplicate (0-1).'),
  similarBugIds: z.array(z.string()).describe('An array of similar bug IDs.'),
});
export type DuplicateBugCheckOutput = z.infer<typeof DuplicateBugCheckOutputSchema>;

export async function duplicateBugCheck(input: DuplicateBugCheckInput): Promise<DuplicateBugCheckOutput> {
  return duplicateBugCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'duplicateBugCheckPrompt',
  input: {schema: DuplicateBugCheckInputSchema},
  output: {schema: DuplicateBugCheckOutputSchema},
  prompt: `You are a bug tracking expert.  You will analyze the provided bug report and determine if it is a duplicate of an existing bug.  \n\nSummary: {{{summary}}}\nSteps to Reproduce: {{{stepsToReproduce}}}\n\nRespond with JSON. Set isDuplicate to true if it is a duplicate, and include the confidence level (0-1) and similar bug IDs (if any).`,
});

const duplicateBugCheckFlow = ai.defineFlow(
  {
    name: 'duplicateBugCheckFlow',
    inputSchema: DuplicateBugCheckInputSchema,
    outputSchema: DuplicateBugCheckOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
