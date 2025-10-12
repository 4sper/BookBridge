
import { BookCard } from "@/app/(app)/_components/book-card";
import { sampleBooks, sampleUsers } from "@/lib/placeholder-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import type { Book } from "@/lib/types";

export default function LibraryPage() {
  const currentUser = sampleUsers[0];
  const userBooks = sampleBooks.filter((book) => book.ownerId === currentUser.id);
  const borrowedBooks = sampleBooks.slice(0, 2); // Mock data for borrowed books
  const lentBooks = sampleBooks.slice(2, 4); // Mock data for lent books


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Library</h2>
          <p className="mt-2 text-muted-foreground">
            Manage your books, track your loans, and see what you're borrowing.
          </p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Add a New Book
        </Button>
      </div>

      <Tabs defaultValue="my-books" className="space-y-6">
        <TabsList>
          <TabsTrigger value="my-books">My Books</TabsTrigger>
          <TabsTrigger value="borrowing">Borrowing</TabsTrigger>
          <TabsTrigger value="lending">Lending</TabsTrigger>
        </TabsList>
        <TabsContent value="my-books">
          <BookGrid books={userBooks} emptyMessage="You haven't added any books to your library yet." />
        </TabsContent>
        <TabsContent value="borrowing">
          <BookGrid books={borrowedBooks} emptyMessage="You are not currently borrowing any books." />
        </TabsContent>
        <TabsContent value="lending">
            <BookGrid books={lentBooks} emptyMessage="You are not currently lending any books."/>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BookGrid({ books, emptyMessage }: { books: Book[], emptyMessage: string }) {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-20 text-center">
        <p className="text-muted-foreground">{emptyMessage}</p>
        {emptyMessage.includes("added any books") && <Button className="mt-4">Add a New Book</Button>}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
