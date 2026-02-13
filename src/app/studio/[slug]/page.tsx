import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Star, Globe, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClassCard } from "@/components/classes/class-card";
import { prisma } from "@/lib/prisma";

interface StudioPageProps {
  params: Promise<{ slug: string }>;
}

export default async function StudioPage({ params }: StudioPageProps) {
  const { slug } = await params;

  const studio = await prisma.studio.findUnique({
    where: { slug },
    include: {
      classes: {
        where: { spotsLeft: { gt: 0 }, startTime: { gte: new Date() } },
        include: {
          studio: { select: { name: true, slug: true, neighborhood: true } },
          instructor: { select: { name: true } },
        },
        orderBy: { startTime: "asc" },
      },
      instructors: true,
    },
  });

  if (!studio) {
    notFound();
  }

  const amenities: string[] = studio.amenities
    ? JSON.parse(studio.amenities)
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

      {/* Studio Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{studio.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {studio.address}, {studio.neighborhood}
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {studio.rating.toFixed(1)} ({studio.reviewCount} reviews)
          </span>
          <span>{"$".repeat(studio.priceRange)}</span>
        </div>
      </div>

      {/* Description */}
      <p className="mb-6 text-muted-foreground">{studio.description}</p>

      {/* Links */}
      <div className="mb-6 flex gap-3">
        <Button variant="outline" size="sm" asChild>
          <a
            href={studio.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Globe className="mr-2 h-4 w-4" />
            Website
          </a>
        </Button>
        {studio.phone && (
          <Button variant="outline" size="sm" asChild>
            <a href={`tel:${studio.phone}`}>
              <Phone className="mr-2 h-4 w-4" />
              Call
            </a>
          </Button>
        )}
      </div>

      {/* Amenities */}
      {amenities.length > 0 && (
        <div className="mb-6">
          <h2 className="mb-2 text-lg font-semibold">Amenities</h2>
          <div className="flex flex-wrap gap-2">
            {amenities.map((amenity) => (
              <Badge key={amenity} variant="secondary" className="capitalize">
                {amenity.replace(/-/g, " ")}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Instructors */}
      {studio.instructors.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 text-lg font-semibold">Instructors</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {studio.instructors.map((instructor) => (
              <div key={instructor.id} className="rounded-xl border p-3">
                <p className="font-medium">{instructor.name}</p>
                {instructor.bio && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {instructor.bio}
                  </p>
                )}
                {instructor.rating > 0 && (
                  <p className="mt-1 flex items-center gap-1 text-sm">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {instructor.rating.toFixed(1)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Classes */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">
          Upcoming Classes ({studio.classes.length})
        </h2>
        {studio.classes.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {studio.classes.map((cls) => (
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
              />
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-muted-foreground">
            No upcoming classes with open spots
          </p>
        )}
      </div>
    </div>
  );
}
