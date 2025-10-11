import Link from "next/link";
import Image from "next/image";
import type { Book } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <Card className="overflow-hidden h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative">
            <Image
              src={book.imageUrl}
              alt={`Cover of ${book.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              data-ai-hint={book.imageHint}
            />
             <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
                <Badge variant={book.format === "eBook" ? "default" : "secondary"}>
                {book.format}
                </Badge>
                <Badge variant={book.availability === "Lend" ? "outline" : "destructive"} className="bg-background/80 backdrop-blur-sm">
                {book.availability}
                </Badge>
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-lg leading-tight truncate group-hover:text-primary">
              {book.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
