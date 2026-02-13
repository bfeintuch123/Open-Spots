import { prisma } from "@/lib/prisma";
import { ClassCard } from "@/components/classes/class-card";
import { CategoryPills } from "@/components/discovery/category-pills";
import { Search } from "lucide-react";

interface DiscoverPageProps {
  searchParams: Promise<{
    type?: string;
    sort?: string;
    q?: string;
  }>;
}

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const params = await searchParams;
  const classType = params.type;
  const sort = params.sort || "time";
  const query = params.q;

  // Build filter conditions
  const where: Record<string, unknown> = {
    spotsLeft: { gt: 0 },
    startTime: { gte: new Date() },
  };

  if (classType) {
    where.classType = classType;
  }

  if (query) {
    where.OR = [
      { name: { contains: query } },
      { studio: { name: { contains: query } } },
      { instructor: { name: { contains: query } } },
    ];
  }

  // Build sort order
  type OrderBy = Record<string, "asc" | "desc">;
  let orderBy: OrderBy;
  switch (sort) {
    case "trending":
      orderBy = { bookingCount: "desc" };
      break;
    case "price-low":
      orderBy = { price: "asc" };
      break;
    case "price-high":
      orderBy = { price: "desc" };
      break;
    case "spots":
      orderBy = { spotsLeft: "asc" };
      break;
    default:
      orderBy = { startTime: "asc" };
  }

  const classes = await prisma.fitnessClass.findMany({
    where,
    include: {
      studio: { select: { name: true, slug: true, neighborhood: true } },
      instructor: { select: { name: true } },
    },
    orderBy,
    take: 50,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Search Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Discover Classes</h1>
        <p className="text-sm text-muted-foreground">
          {classes.length} classes with open spots
        </p>
      </div>

      {/* Search Bar */}
      <form className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            name="q"
            placeholder="Search classes, studios, or instructors..."
            defaultValue={query}
            className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </form>

      {/* Filters */}
      <div className="mb-6">
        <CategoryPills />
      </div>

      {/* Sort Options */}
      <div className="mb-4 flex items-center gap-2 overflow-x-auto text-sm">
        <span className="text-muted-foreground">Sort:</span>
        {[
          { value: "time", label: "Soonest" },
          { value: "trending", label: "Trending" },
          { value: "price-low", label: "Price: Low" },
          { value: "price-high", label: "Price: High" },
          { value: "spots", label: "Fewest Spots" },
        ].map((option) => (
          <a
            key={option.value}
            href={`/discover?sort=${option.value}${classType ? `&type=${classType}` : ""}${query ? `&q=${query}` : ""}`}
            className={`shrink-0 rounded-full px-3 py-1 transition-colors ${
              sort === option.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {option.label}
          </a>
        ))}
      </div>

      {/* Results */}
      {classes.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls) => (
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
        <div className="py-16 text-center">
          <p className="text-lg font-medium">No classes found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your filters or search terms
          </p>
        </div>
      )}
    </div>
  );
}
