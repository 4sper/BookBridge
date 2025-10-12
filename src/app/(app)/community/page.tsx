
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { sampleUsers } from "@/lib/placeholder-data";
import { Star, UserCheck, Mail } from "lucide-react";
import Link from "next/link";

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Community Members</h2>
        <p className="mt-2 text-muted-foreground">
          Connect with other book lovers in the BookBridge community.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sampleUsers.map((user) => (
          <Card key={user.id} className="text-center">
            <CardContent className="p-6">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.avatarHint} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h3 className="text-xl font-bold">{user.name}</h3>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              
              <div className="mt-4 flex justify-center items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>{user.trustScore}</span>
                </div>
                <div className="flex items-center gap-1">
                  <UserCheck className="h-4 w-4 text-primary" />
                  <span>{user.badges.join(", ")}</span>
                </div>
              </div>
              
              <div className="mt-6 flex flex-col gap-2">
                <Button asChild>
                    <Link href={`/profile/${user.id}`}>View Profile</Link>
                </Button>
                <Button variant="outline">
                    <Mail className="mr-2 h-4 w-4"/>
                    Message
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
