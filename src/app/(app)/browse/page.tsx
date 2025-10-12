"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookCard } from "@/app/(app)/_components/book-card";
import { sampleBooks } from "@/lib/placeholder-data";
import { Search } from "lucide-react";
import type { Book } from "@/lib/types";

export default function BrowsePage() {
  const [allBooks, setAllBooks] = React.useState<Book[]>(sampleBooks);
  const [searchTerm, setSearchTerm] = React.useState("");

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);
    if (term === "") {
        setAllBooks(sampleBooks);
    } else {
        const filteredBooks = sampleBooks.filter(
            (book) =>
                book.title.toLowerCase().includes(term) ||
                book.author.toLowerCase().includes(term)
        );
        setAllBooks(filteredBooks);
    }
  };

  const forLend = allBooks.filter((book) => book.availability === "Lend");
  const forSale = allBooks.filter((book) => book.availability === "Sell");
  const eBooks = allBooks.filter((book) => book.format === "eBook");

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Explore the Library</h2>
        <p className="mt-2 text-muted-foreground">
          Find your next great read. Borrow from the community or buy a pre-loved book.
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all">All Books</TabsTrigger>
            <TabsTrigger value="for-lend">For Lend</TabsTrigger>
            <TabsTrigger value="for-sale">For Sale</TabsTrigger>
            <TabsTrigger value="ebooks">eBooks</TabsTrigger>
          </TabsList>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search title or author..." 
                className="pl-10" 
                value={searchTerm}
                onChange={handleSearch}
            />
          </div>
        </div>
        <TabsContent value="all">
          <BookGrid books={allBooks} />
        </TabsContent>
        <TabsContent value="for-lend">
          <BookGrid books={forLend} />
        </TabsContent>
        <TabsContent value="for-sale">
          <BookGrid books={forSale} />
        </TabsContent>
        <TabsContent value="ebooks">
          <BookGrid books={eBooks} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BookGrid({ books }: { books: Book[] }) {
  if (books.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed py-20 text-center">
        <p className="text-muted-foreground">No books found for this category.</p>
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
