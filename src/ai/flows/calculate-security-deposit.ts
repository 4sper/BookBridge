'use server';

/**
 * @fileOverview An AI agent to calculate the security deposit for a book.
 *
 * - calculateSecurityDeposit - A function that calculates the security deposit for a book.
 * - CalculateSecurityDepositInput - The input type for the calculateSecurityDeposit function.
 * - CalculateSecurityDepositOutput - The return type for the calculateSecurityDeposit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateSecurityDepositInputSchema = z.object({
  bookPrice: z.number().describe('The price of the book.'),
  popularity: z.number().describe('The popularity of the book (number of times borrowed).'),
  condition: z.enum(['New', 'Good', 'Used']).describe('The condition of the book.'),
  loanDuration: z.number().describe('The duration of the loan in days.'),
});
export type CalculateSecurityDepositInput = z.infer<
  typeof CalculateSecurityDepositInputSchema
>;

const CalculateSecurityDepositOutputSchema = z.object({
  securityDeposit: z
    .number()
    .describe('The recommended security deposit for the book.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the calculated security deposit.'),
});
export type CalculateSecurityDepositOutput = z.infer<
  typeof CalculateSecurityDepositOutputSchema
>;

export async function calculateSecurityDeposit(
  input: CalculateSecurityDepositInput
): Promise<CalculateSecurityDepositOutput> {
  return calculateSecurityDepositFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calculateSecurityDepositPrompt',
  input: {schema: CalculateSecurityDepositInputSchema},
  output: {schema: CalculateSecurityDepositOutputSchema},
  prompt: `You are an AI assistant that specializes in calculating security deposits for books being lent out.  You must set the securityDeposit field to a reasonable monetary amount based on the bookPrice, popularity, condition, and loanDuration.  Explain your reasoning in the reasoning field.

Book Price: {{{bookPrice}}}
Popularity (number of times borrowed): {{{popularity}}}
Condition: {{{condition}}}
Loan Duration (days): {{{loanDuration}}}`,
});

const calculateSecurityDepositFlow = ai.defineFlow(
  {
    name: 'calculateSecurityDepositFlow',
    inputSchema: CalculateSecurityDepositInputSchema,
    outputSchema: CalculateSecurityDepositOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
