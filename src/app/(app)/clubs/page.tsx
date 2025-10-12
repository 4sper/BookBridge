
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { sampleUsers, sampleBooks } from "@/lib/placeholder-data";
import { Users, Book } from "lucide-react";

const bookClubs = [
  {
    id: 'club-1',
    name: 'Modern Fiction Readers',
    description: 'A club for those who love contemporary novels and discussing the latest literary hits.',
    currentBookId: '6', // The Psychology of Money
    members: [sampleUsers[0], sampleUsers[1]],
  },
  {
    id: 'club-2',
    name: 'Tech & Code Book Club',
    description: 'We dive deep into books about technology, software development, and the digital world.',
    currentBookId: '7', // Clean Code
    members: [sampleUsers[1]],
  },
  {
    id: 'club-3',
    name: 'Classic Literature Society',
    description: 'Exploring timeless classics and the enduring power of literature from past eras.',
    currentBookId: '8', // The Great Gatsby
    members: [sampleUsers[0]],
  },
];

export default function BookClubsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Book Clubs</h2>
        <p className="mt-2 text-muted-foreground">
          Join a club, discover new books, and share your thoughts with fellow readers.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {bookClubs.map((club) => {
          const currentBook = sampleBooks.find(b => b.id === club.currentBookId);
          return (
            <Card key={club.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{club.name}</CardTitle>
                <CardDescription>{club.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {currentBook && (
                  <div className="flex items-center gap-3 rounded-md border p-3">
                    <Book className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Currently Reading</p>
                      <p className="font-semibold">{currentBook.title}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div className="flex -space-x-2 overflow-hidden">
                        {club.members.map(member => (
                            <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                                <AvatarImage src={member.avatarUrl} alt={member.name} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{club.members.length} Members</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Join Club</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
