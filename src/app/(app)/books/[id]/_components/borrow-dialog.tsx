
"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getSecurityDeposit } from "@/app/actions";
import type { Book } from "@/lib/types";
import { Loader2, Sparkles, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

type SecurityDepositResult = {
  securityDeposit: number;
  reasoning: string;
};

export function BorrowDialog({ book }: { book: Book }) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [loanDuration, setLoanDuration] = React.useState(30);
  const [isLoading, setIsLoading] = React.useState(false);
  const [depositResult, setDepositResult] =
    React.useState<SecurityDepositResult | null>(null);

  const handleCalculateDeposit = React.useCallback(async () => {
    if (!loanDuration || loanDuration <= 0) {
        setDepositResult(null);
        return;
    }
    setIsLoading(true);
    setDepositResult(null);
    const result = await getSecurityDeposit(book.id, loanDuration);
    if (result.success && result.data) {
      setDepositResult(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
    setIsLoading(false);
  }, [book.id, loanDuration, toast]);

  React.useEffect(() => {
    if (open) {
        handleCalculateDeposit();
    }
  }, [open, handleCalculateDeposit]);


  const handleBorrowRequest = () => {
    // Simulate sending a borrow request
    toast({
      title: "Request Sent!",
      description: `Your request to borrow "${book.title}" has been sent to the owner.`,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" disabled={book.availability !== "Lend"}>
          {book.availability === "Lend" ? "Borrow this Book" : "Not for loan"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Borrow: {book.title}
          </DialogTitle>
          <DialogDescription>
            Confirm your loan period to see the required security deposit.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="loan-duration" className="text-right">
              Loan Duration
            </Label>
            <Input
              id="loan-duration"
              type="number"
              value={loanDuration}
              onChange={(e) => setLoanDuration(parseInt(e.target.value, 10) || 0)}
              className="col-span-3"
              placeholder="e.g., 30"
            />
          </div>
           <Button variant="outline" onClick={handleCalculateDeposit} disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Calculate Security Deposit
            </Button>
        </div>

        <div className="min-h-[140px] flex items-center justify-center">
            {isLoading ? (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p>Calculating deposit...</p>
                </div>
            ) : depositResult ? (
                 <Alert className="bg-primary/5 border-primary/20">
                    <Sparkles className="h-4 w-4 !text-primary/80" />
                    <AlertTitle className="text-primary font-bold">AI-Powered Security Deposit</AlertTitle>
                    <AlertDescription className="text-foreground/80 space-y-2">
                        <p className="text-3xl font-bold text-center py-2">₹{depositResult.securityDeposit.toFixed(2)}</p>
                        <div className="text-xs text-muted-foreground flex gap-2 border-t pt-2">
                            <Info className="h-4 w-4 shrink-0 mt-0.5" />
                            <span><span className="font-semibold">Reasoning:</span> {depositResult.reasoning}</span>
                        </div>
                    </AlertDescription>
                </Alert>
            ) : (
                <div className="text-center text-muted-foreground text-sm">
                    <p>Enter a loan duration and click calculate to see the deposit.</p>
                </div>
            )}
        </div>

        <DialogFooter>
          <Button
            type="submit"
            onClick={handleBorrowRequest}
            disabled={!depositResult || isLoading}
            className="w-full"
            size="lg"
          >
            Send Borrow Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
