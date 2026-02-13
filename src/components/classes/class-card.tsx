import Link from "next/link";
import { Clock, MapPin, Users, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface ClassCardProps {
  id: string;
  name: string;
  classType: string;
  startTime: Date;
  durationMin: number;
  price: number;
  spotsLeft: number;
  totalSpots: number;
  difficulty: string;
  intensity: number;
  isTrending: boolean;
  studio: {
    name: string;
    slug: string;
    neighborhood: string;
  };
  instructor: {
    name: string;
  };
  compact?: boolean;
}

const classTypeColors: Record<string, string> = {
  yoga: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  hiit: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  cycling:
    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  pilates:
    "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  boxing:
    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  strength:
    "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  dance:
    "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900 dark:text-fuchsia-200",
  running:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  barre:
    "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  stretch:
    "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
};

export function ClassCard({
  id,
  name,
  classType,
  startTime,
  durationMin,
  price,
  spotsLeft,
  totalSpots,
  difficulty,
  intensity,
  isTrending,
  studio,
  instructor,
  compact = false,
}: ClassCardProps) {
  const spotsPercentage = spotsLeft / totalSpots;
  const isLowSpots = spotsPercentage <= 0.2;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardContent className={cn("p-4", compact && "p-3")}>
        {/* Top row: Type badge + spots/trending */}
        <div className="flex items-center justify-between gap-2">
          <Badge
            className={cn(
              "text-xs font-medium capitalize",
              classTypeColors[classType] || "bg-secondary text-secondary-foreground"
            )}
            variant="secondary"
          >
            {classType}
          </Badge>
          <div className="flex items-center gap-2">
            {isTrending && (
              <Badge variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                <Flame className="mr-1 h-3 w-3" />
                Trending
              </Badge>
            )}
            <span
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                isLowSpots
                  ? "text-red-600 dark:text-red-400"
                  : "text-muted-foreground"
              )}
            >
              <Users className="h-3 w-3" />
              {spotsLeft} left
            </span>
          </div>
        </div>

        {/* Class name + studio */}
        <div className="mt-3">
          <Link href={`/class/${id}`} className="hover:underline">
            <h3
              className={cn(
                "font-semibold leading-tight",
                compact ? "text-sm" : "text-base"
              )}
            >
              {name}
            </h3>
          </Link>
          <Link
            href={`/studio/${studio.slug}`}
            className="mt-0.5 text-sm text-muted-foreground hover:underline"
          >
            {studio.name}
          </Link>
        </div>

        {/* Instructor */}
        <p className="mt-1 text-xs text-muted-foreground">
          with {instructor.name}
        </p>

        {/* Time + Duration + Location */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {format(new Date(startTime), "EEE, h:mm a")} &middot;{" "}
            {durationMin} min
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {studio.neighborhood}
          </span>
        </div>

        {/* Bottom row: Price + Difficulty + Book */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold">${price}</span>
            {difficulty !== "all" && (
              <Badge variant="outline" className="text-xs capitalize">
                {difficulty}
              </Badge>
            )}
          </div>
          <Button size="sm" asChild>
            <Link href={`/class/${id}`}>Book Now</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
