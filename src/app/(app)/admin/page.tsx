
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sampleBooks, sampleUsers } from "@/lib/placeholder-data";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const sampleDisputes = [
  {
    id: "d-1",
    bookId: "1",
    initiatorId: "user-1",
    accusedId: "user-2",
    reason: "Book returned in a worse condition than it was lent.",
    status: "Open",
    date: "2024-07-20",
  },
  {
    id: "d-2",
    bookId: "3",
    initiatorId: "user-2",
    accusedId: "user-1",
    reason: "Borrower has not returned the book after the loan period ended.",
    status: "Resolved",
    date: "2024-07-15",
  },
  {
    id: "d-3",
    bookId: "2",
    initiatorId: "user-1",
    accusedId: "user-2",
    reason: "Security deposit not fully refunded.",
    status: "Escalated",
    date: "2024-07-18",
  },
];

export default function AdminDisputesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dispute Resolution</h2>
        <p className="mt-2 text-muted-foreground">
          Manage and resolve user-reported disputes.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Open Disputes</CardTitle>
          <CardDescription>
            Review the details and take action on unresolved disputes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book</TableHead>
                <TableHead className="hidden md:table-cell">
                  Initiator
                </TableHead>
                <TableHead className="hidden md:table-cell">Accused</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleDisputes.map((dispute) => {
                const book = sampleBooks.find((b) => b.id === dispute.bookId);
                const initiator = sampleUsers.find(
                  (u) => u.id === dispute.initiatorId
                );
                const accused = sampleUsers.find(
                  (u) => u.id === dispute.accusedId
                );

                return (
                  <TableRow key={dispute.id}>
                    <TableCell className="font-medium">
                      {book?.title || "Unknown Book"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {initiator?.name || "Unknown User"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {accused?.name || "Unknown User"}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {dispute.reason}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          dispute.status === "Open"
                            ? "destructive"
                            : dispute.status === "Resolved"
                            ? "default"
                            : "secondary"
                        }
                        className={dispute.status === 'Resolved' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}
                      >
                        {dispute.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Mark as Resolved</DropdownMenuItem>
                          <DropdownMenuItem>Contact Users</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
