import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FavoritesPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Heart className="h-8 w-8 text-muted-foreground" />
      </div>
      <h1 className="text-2xl font-bold">Your Favorites</h1>
      <p className="mt-2 text-muted-foreground">
        Sign in to save your favorite classes and studios. Heart the classes you
        love and they&apos;ll show up here.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href="/login">Sign In</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/discover">
            <Search className="mr-2 h-4 w-4" />
            Discover Classes
          </Link>
        </Button>
      </div>
    </div>
  );
}
