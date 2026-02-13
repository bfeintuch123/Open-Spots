import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Users, Star, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClassCard } from "@/components/classes/class-card";
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";

interface ClassDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ClassDetailPage({
  params,
}: ClassDetailPageProps) {
  const { id } = await params;

  const fitnessClass = await prisma.fitnessClass.findUnique({
    where: { id },
    include: {
      studio: true,
      instructor: true,
    },
  });

  if (!fitnessClass) {
    notFound();
  }

  // Get similar classes (same type, different class)
  const similarClasses = await prisma.fitnessClass.findMany({
    where: {
      classType: fitnessClass.classType,
      id: { not: fitnessClass.id },
      spotsLeft: { gt: 0 },
    },
    include: {
      studio: { select: { name: true, slug: true, neighborhood: true } },
      instructor: { select: { name: true } },
    },
    take: 3,
  });

  const spotsPercentage = fitnessClass.spotsLeft / fitnessClass.totalSpots;
  const isLowSpots = spotsPercentage <= 0.2;
  const tags: string[] = fitnessClass.tags
    ? JSON.parse(fitnessClass.tags)
    : [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      {/* Back button */}
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/discover">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Discover
        </Link>
      </Button>

      {/* Class Header */}
      <div className="mb-6">
        <Badge className="mb-2 capitalize">{fitnessClass.classType}</Badge>
        <h1 className="text-3xl font-bold">{fitnessClass.name}</h1>
        <Link
          href={`/studio/${fitnessClass.studio.slug}`}
          className="mt-1 text-lg text-muted-foreground hover:underline"
        >
          {fitnessClass.studio.name}
        </Link>
      </div>

      {/* Key Details */}
      <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl border p-4 sm:grid-cols-4">
        <div>
          <p className="text-xs text-muted-foreground">Date & Time</p>
          <p className="font-medium">
            {format(new Date(fitnessClass.startTime), "EEE, MMM d")}
          </p>
          <p className="text-sm text-muted-foreground">
            {format(new Date(fitnessClass.startTime), "h:mm a")}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Duration</p>
          <p className="flex items-center gap-1 font-medium">
            <Clock className="h-4 w-4" />
            {fitnessClass.durationMin} min
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Spots Left</p>
          <p
            className={`flex items-center gap-1 font-medium ${
              isLowSpots ? "text-red-600 dark:text-red-400" : ""
            }`}
          >
            <Users className="h-4 w-4" />
            {fitnessClass.spotsLeft} / {fitnessClass.totalSpots}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Price</p>
          <p className="text-2xl font-bold">${fitnessClass.price}</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <h2 className="mb-2 text-lg font-semibold">About This Class</h2>
        <p className="text-muted-foreground">{fitnessClass.description}</p>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="capitalize">
              {tag.replace(/-/g, " ")}
            </Badge>
          ))}
        </div>
      )}

      {/* Difficulty & Intensity */}
      <div className="mb-6 flex gap-4">
        {fitnessClass.difficulty !== "all" && (
          <div>
            <p className="text-xs text-muted-foreground">Difficulty</p>
            <Badge variant="outline" className="capitalize">
              {fitnessClass.difficulty}
            </Badge>
          </div>
        )}
        <div>
          <p className="text-xs text-muted-foreground">Intensity</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`h-2 w-6 rounded-full ${
                  level <= fitnessClass.intensity
                    ? "bg-primary"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Instructor */}
      <div className="mb-6 rounded-xl border p-4">
        <h2 className="mb-2 text-lg font-semibold">Your Instructor</h2>
        <div>
          <p className="font-medium">{fitnessClass.instructor.name}</p>
          {fitnessClass.instructor.bio && (
            <p className="mt-1 text-sm text-muted-foreground">
              {fitnessClass.instructor.bio}
            </p>
          )}
          {fitnessClass.instructor.rating > 0 && (
            <p className="mt-2 flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {fitnessClass.instructor.rating.toFixed(1)}
            </p>
          )}
        </div>
      </div>

      {/* Studio Info */}
      <div className="mb-6 rounded-xl border p-4">
        <h2 className="mb-2 text-lg font-semibold">Studio</h2>
        <Link
          href={`/studio/${fitnessClass.studio.slug}`}
          className="font-medium hover:underline"
        >
          {fitnessClass.studio.name}
        </Link>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {fitnessClass.studio.address}, {fitnessClass.studio.neighborhood}
        </p>
        <div className="mt-2 flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {fitnessClass.studio.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground">
            {fitnessClass.studio.reviewCount} reviews
          </span>
        </div>
      </div>

      {/* Book Now CTA */}
      <div className="sticky bottom-16 z-40 rounded-xl border bg-background p-4 shadow-lg md:bottom-0">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold">${fitnessClass.price}</p>
            <p
              className={`text-sm ${
                isLowSpots
                  ? "font-medium text-red-600 dark:text-red-400"
                  : "text-muted-foreground"
              }`}
            >
              {fitnessClass.spotsLeft} spots left
            </p>
          </div>
          <Button size="lg" asChild>
            <a
              href={fitnessClass.studio.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Now
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>

      {/* Similar Classes */}
      {similarClasses.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Similar Classes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similarClasses.map((cls) => (
              <ClassCard
                key={cls.id}
                id={cls.id}
                name={cls.name}
                classType={cls.classType}
                startTime={cls.startTime}
                durationMin={cls.durationMin}
                price={cls.price}
                spotsLeft={cls.spotsLeft}
                totalSpots={cls.totalSpots}
                difficulty={cls.difficulty}
                intensity={cls.intensity}
                isTrending={cls.isTrending}
                studio={cls.studio}
                instructor={cls.instructor}
                compact
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
