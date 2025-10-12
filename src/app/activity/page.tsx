
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { sampleBooks, sampleUsers } from "@/lib/placeholder-data";
import { BookUp, BookDown } from "lucide-react";

type ActivityItem = {
  id: string;
  type: 'borrow' | 'return' | 'lend' | 'request';
  bookId: string;
  userId: string;
  timestamp: string;
};

const sampleActivities: ActivityItem[] = [
  { id: '1', type: 'borrow', bookId: '1', userId: 'user-1', timestamp: '2 days ago' },
  { id: '2', type: 'return', bookId: '3', userId: 'user-1', timestamp: '5 days ago' },
  { id: '3', type: 'lend', bookId: '2', userId: 'user-2', timestamp: '1 week ago' },
  { id: '4', type: 'request', bookId: '6', userId: 'user-1', timestamp: '2 weeks ago' },
];

export default function ActivityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Activity</h2>
        <p className="mt-2 text-muted-foreground">
          A log of your recent borrowing and lending activities.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sampleActivities.map((activity) => {
              const book = sampleBooks.find(b => b.id === activity.bookId);
              const user = sampleUsers.find(u => u.id === activity.userId);
              if (!book || !user) return null;

              let actionText = "";
              let icon = <BookUp className="h-5 w-5 text-primary" />;

              switch (activity.type) {
                case 'borrow':
                  actionText = `You borrowed "${book.title}".`;
                  icon = <BookDown className="h-5 w-5 text-green-500" />;
                  break;
                case 'return':
                  actionText = `You returned "${book.title}".`;
                  icon = <BookUp className="h-5 w-5 text-blue-500" />;
                  break;
                case 'lend':
                  actionText = `You lent "${book.title}" to another user.`;
                  icon = <BookUp className="h-5 w-5 text-purple-500" />;
                  break;
                case 'request':
                    actionText = `You requested to borrow "${book.title}".`;
                    icon = <BookDown className="h-5 w-5 text-yellow-500" />;
                    break;
                default:
                    break;
              }

              return (
                <div key={activity.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary/50">
                  <div className="p-2 bg-secondary rounded-full">
                    {icon}
                  </div>
                  <div className="flex-grow">
                    <p>{actionText}</p>
                    <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                  </div>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={book.imageUrl} alt={book.title} data-ai-hint={book.imageHint}/>
                    <AvatarFallback>{book.title.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
