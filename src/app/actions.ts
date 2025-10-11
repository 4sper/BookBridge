"use server";

import {
  calculateSecurityDeposit,
  type CalculateSecurityDepositInput,
} from "@/ai/flows/calculate-security-deposit";
import { sampleBooks } from "@/lib/placeholder-data";

export async function getSecurityDeposit(
  bookId: string,
  loanDuration: number
) {
  const book = sampleBooks.find((b) => b.id === bookId);
  if (!book) {
    return { success: false, error: "Book not found." };
  }

  const input: CalculateSecurityDepositInput = {
    bookPrice: book.price,
    popularity: book.popularity,
    condition: book.condition,
    loanDuration: loanDuration,
  };

  try {
    const result = await calculateSecurityDeposit(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error calculating security deposit:", error);
    return { success: false, error: "Failed to calculate security deposit." };
  }
}
