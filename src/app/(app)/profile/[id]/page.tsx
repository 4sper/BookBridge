import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { sampleUsers } from "@/lib/placeholder-data";
import { Star, UserCheck, Mail, Edit } from "lucide-react";
import { notFound } from "next/navigation";

export default function UserProfilePage({ params }: { params: { id: string } }) {
    const user = sampleUsers.find(u => u.id === params.id); 

    if(!user) {
        notFound();
    }

    const isCurrentUser = user.id === sampleUsers[0].id;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
             <div>
                <h2 className="text-3xl font-bold tracking-tight">{isCurrentUser ? "My Profile" : user.name}</h2>
                <p className="mt-2 text-muted-foreground">
                {isCurrentUser ? "View and edit your personal information." : `Public profile for ${user.name}.`}
                </p>
            </div>
            <Card>
                <CardHeader className="text-center">
                    <Avatar className="h-32 w-32 mx-auto mb-4 border-4 border-primary/20">
                        <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.avatarHint} className="h-full w-full object-cover" />
                        <AvatarFallback className="text-5xl">{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                     <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                    <p className="text-lg text-muted-foreground">{user.email}</p>
                </CardHeader>
                <CardContent className="mt-4">
                     <div className="flex justify-center items-center gap-6 text-md">
                        <div className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500" />
                            <span className="font-semibold">{user.trustScore}</span>
                            <span className="text-muted-foreground">Trust Score</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <UserCheck className="h-5 w-5 text-primary" />
                             <span className="font-semibold">{user.badges.join(", ")}</span>
                        </div>
                    </div>
                     <div className="mt-8 flex justify-center gap-4">
                        { isCurrentUser ? (
                            <Button size="lg">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Profile
                            </Button>
                        ) : (
                            <Button size="lg">
                                <Mail className="mr-2 h-4 w-4" />
                                Message {user.name.split(' ')[0]}
                            </Button>
                        )}
                         <Button size="lg" variant="outline">
                            Contact Support
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
