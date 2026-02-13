"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { CLASS_TYPES } from "@/lib/constants";

export function CategoryPills() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {CLASS_TYPES.map((type) => (
        <Link
          key={type.value}
          href={`/discover?type=${type.value}`}
          className={cn(
            "inline-flex shrink-0 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            "hover:bg-primary hover:text-primary-foreground",
            "bg-background text-foreground"
          )}
        >
          {type.label}
        </Link>
      ))}
    </div>
  );
}
