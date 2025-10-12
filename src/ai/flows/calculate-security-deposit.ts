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
  popularity: z
    .number()
    .describe('The popularity of the book (number of times borrowed).'),
  condition: z
    .enum(['New', 'Good', 'Used'])
    .describe('The condition of the book.'),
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
  prompt: `You are an AI assistant that specializes in calculating security deposits for books being lent out. Your goal is to determine a fair security deposit that protects the book owner but is not excessively high for the borrower.

**Do not simply return the book's price as the security deposit.**

Instead, use the following factors to calculate a \`securityDeposit\`. The final amount should be a thoughtful combination of these inputs, not just the \`bookPrice\`.

- **\`bookPrice\` (₹{{{bookPrice}}}):** This is the baseline value of the book. The deposit should be related to this but not necessarily equal to it.
- **\`popularity\` (borrowed {{{popularity}}} times):** A more popular book might be in higher demand, but it also sees more wear. A very popular book might warrant a slightly lower deposit to encourage sharing.
- **\`condition\` ({{{condition}}}):** This is a critical factor.
  - 'New': The deposit should be higher to protect its pristine condition. Around 80-100% of the book price.
  - 'Good': A moderate deposit. Around 60-80% of the book price.
  - 'Used': A lower deposit, as some wear is expected. Around 40-60% of the book price.
- **\`loanDuration\` ({{{loanDuration}}} days):** A longer loan duration slightly increases the risk of damage or loss, so you might increase the deposit by a small amount for very long loans.

Set the \`securityDeposit\` field to a reasonable monetary amount and explain your decision-making process in the \`reasoning\` field.

Book Price: ₹{{{bookPrice}}}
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
