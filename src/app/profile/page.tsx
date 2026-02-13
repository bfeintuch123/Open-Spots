import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <User className="h-8 w-8 text-muted-foreground" />
      </div>
      <h1 className="text-2xl font-bold">Your Profile</h1>
      <p className="mt-2 text-muted-foreground">
        Sign in to manage your profile, set your preferences, and get
        personalized class recommendations.
      </p>
      <Button className="mt-6" asChild>
        <Link href="/login">Sign In</Link>
      </Button>
    </div>
  );
}
