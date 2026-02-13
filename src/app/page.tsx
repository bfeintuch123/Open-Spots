import Link from "next/link";
import { ArrowRight, MapPin, Search, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClassCard } from "@/components/classes/class-card";
import { CategoryPills } from "@/components/discovery/category-pills";
import { prisma } from "@/lib/prisma";

async function getTrendingClasses() {
  return prisma.fitnessClass.findMany({
    where: { isTrending: true, spotsLeft: { gt: 0 } },
    include: {
      studio: { select: { name: true, slug: true, neighborhood: true } },
      instructor: { select: { name: true } },
    },
    orderBy: { bookingCount: "desc" },
    take: 6,
  });
}

async function getPopularStudios() {
  return prisma.studio.findMany({
    where: { isPopular: true },
    orderBy: { rating: "desc" },
    take: 6,
  });
}

export default async function HomePage() {
  const [trendingClasses, popularStudios] = await Promise.all([
    getTrendingClasses(),
    getPopularStudios(),
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-background via-background to-muted">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              <span>Only classes with real open spots</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Find your next
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                fitness class
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
              Stop checking 10 different studio websites. Open Spots shows you
              every available class nearby — ready to book right now.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/discover">
                  <Search className="mr-2 h-4 w-4" />
                  Find Classes Near Me
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/discover">
                  <MapPin className="mr-2 h-4 w-4" />
                  Browse NYC Studios
                </Link>
              </Button>
            </div>
          </div>
          {/* Decorative gradient blob */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        </div>
      </section>

      {/* Category Pills */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Browse by Class Type
          </h2>
          <CategoryPills />
        </div>
      </section>

      {/* Trending Classes */}
      {trendingClasses.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Trending Now</h2>
                <p className="text-sm text-muted-foreground">
                  The hottest classes in NYC right now
                </p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/discover?sort=trending">
                  View All
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trendingClasses.map((cls) => (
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
          </div>
        </section>
      )}

      {/* Popular Studios */}
      {popularStudios.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Popular Studios</h2>
                <p className="text-sm text-muted-foreground">
                  NYC&apos;s most-loved fitness studios
                </p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/discover">
                  View All
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popularStudios.map((studio) => (
                <Link
                  key={studio.id}
                  href={`/studio/${studio.slug}`}
                  className="group rounded-xl border bg-card p-4 transition-all hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold group-hover:underline">
                        {studio.name}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {studio.neighborhood}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-sm font-medium">
                      {studio.rating.toFixed(1)}
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                    {studio.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{studio.reviewCount} reviews</span>
                    <span>&middot;</span>
                    <span>{"$".repeat(studio.priceRange)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to find your next class?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Browse hundreds of fitness classes across NYC. No waitlists, no
            noise — just available spots ready to book.
          </p>
          <Button size="lg" className="mt-6" asChild>
            <Link href="/discover">
              <Search className="mr-2 h-4 w-4" />
              Start Exploring
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
