
import Image from "next/image";
import { notFound } from "next/navigation";
import { sampleBooks, sampleUsers } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Library, Tag, Box, BookUp, UserCheck } from "lucide-react";
import { BorrowDialog } from "./_components/borrow-dialog";

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = sampleBooks.find((b) => b.id === params.id);

  if (!book) {
    notFound();
  }

  const owner = sampleUsers.find((u) => u.id === book.ownerId);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-1">
          <Card className="overflow-hidden shadow-lg">
            <div className="aspect-[2/3] relative">
              <Image
                src={book.imageUrl}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                data-ai-hint={book.imageHint}
              />
            </div>
          </Card>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary">{book.format}</Badge>
              <Badge variant="secondary">{book.availability}</Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">{book.title}</h1>
            <p className="mt-1 text-xl text-muted-foreground">by {book.author}</p>
          </div>

          <div className="flex items-center gap-4">
            <BorrowDialog book={book} />
          </div>

          <p className="text-lg leading-relaxed">{book.description}</p>

          <Card>
            <CardHeader>
              <CardTitle>Book Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <DetailItem icon={<Library className="h-4 w-4" />} label="Genre" value={book.genre} />
              <DetailItem icon={<Tag className="h-4 w-4" />} label="ISBN" value={book.isbn} />
              <DetailItem icon={<Box className="h-4 w-4" />} label="Condition" value={book.condition} />
              <DetailItem icon={<BookUp className="h-4 w-4" />} label="Price" value={`₹${book.price.toFixed(2)}`} />
            </CardContent>
          </Card>

          {owner && (
            <Card className="bg-secondary/50">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={owner.avatarUrl} alt={owner.name} data-ai-hint={owner.avatarHint} />
                  <AvatarFallback>{owner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm text-muted-foreground">Owner</p>
                  <CardTitle className="text-xl">{owner.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>{owner.trustScore} Trust Score</span>
                </div>
                <div className="flex items-center gap-1">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <span>{owner.badges.join(", ")}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-muted-foreground pt-1">{icon}</div>
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}
