
'use server';

/**
 * @fileOverview Generates a FAQ about Public Provident Fund (PPF).
 *
 * - generatePpfFaq - A function that generates PPF FAQ.
 * - GeneratePpfFaqInput - The input type for the generatePpfFaq function.
 * - GeneratePpfFaqOutput - The return type for the generatePpfFaq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePpfFaqInputSchema = z.object({
  topic: z
    .string()
    .default('Public Provident Fund')
    .describe('The topic for which to generate FAQs.'),
});
export type GeneratePpfFaqInput = z.infer<typeof GeneratePpfFaqInputSchema>;

const GeneratePpfFaqOutputSchema = z.object({
  faq: z.string().describe('A list of frequently asked questions about PPF in markdown format. Each Q&A pair should be formatted like: **Q:** Question text... **A:** Answer text...'),
});
export type GeneratePpfFaqOutput = z.infer<typeof GeneratePpfFaqOutputSchema>;

export async function generatePpfFaq(input: GeneratePpfFaqInput): Promise<GeneratePpfFaqOutput> {
  return generatePpfFaqFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePpfFaqPrompt',
  input: {schema: GeneratePpfFaqInputSchema},
  output: {schema: GeneratePpfFaqOutputSchema},
  prompt: `You are an expert financial advisor specializing in Public Provident Fund (PPF). Generate a list of frequently asked questions (FAQ) about {{topic}}. The FAQ should address basic questions that a new user would ask, and it should be written in a clear and concise manner.

Consider including questions about:
* What is PPF?
* What are the tax benefits of PPF?
* What are the rules for partial withdrawal from PPF?
* What is the maximum investment amount in PPF?
* How is interest calculated in PPF?
* What are the extension options for PPF?
* What is the current interest rate for PPF?
* What is the minimum and maximum tenure for PPF?
* What are the eligibility criteria for opening a PPF account?

Output the FAQ as a list of questions and answers in markdown format. Each Q&A pair should be formatted like: **Q:** Question text... **A:** Answer text...`,
});

const generatePpfFaqFlow = ai.defineFlow(
  {
    name: 'generatePpfFaqFlow',
    inputSchema: GeneratePpfFaqInputSchema,
    outputSchema: GeneratePpfFaqOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

    