"use client";

import { useEffect, useState } from "react";
import { User, onAuthStateChanged } from "firebase/auth";

import { auth } from "@/lib/firebase";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { Mail, Edit } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          My Profile
        </h2>
        <p className="mt-2 text-muted-foreground">
          View and edit your personal information.
        </p>
      </div>

      <Card>
        <CardHeader className="text-center">
          <Avatar className="h-32 w-32 mx-auto mb-4 border-4 border-primary/20">
            <AvatarFallback className="text-5xl">
              {(
                user?.displayName?.charAt(0) ||
                user?.email?.charAt(0) ||
                "U"
              ).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <CardTitle className="text-3xl font-headline">
            {user?.displayName ||
              user?.email?.split("@")[0] ||
              "User"}
          </CardTitle>

          <p className="text-lg text-muted-foreground">
            {user?.email || ""}
          </p>
        </CardHeader>

        <CardContent className="mt-4">
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>

            <Button size="lg" variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}