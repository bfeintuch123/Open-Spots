export const CLASS_TYPES = [
  { value: "yoga", label: "Yoga" },
  { value: "hiit", label: "HIIT" },
  { value: "cycling", label: "Cycling" },
  { value: "pilates", label: "Pilates" },
  { value: "boxing", label: "Boxing" },
  { value: "strength", label: "Strength" },
  { value: "dance", label: "Dance" },
  { value: "running", label: "Running" },
  { value: "barre", label: "Barre" },
  { value: "stretch", label: "Stretch & Recovery" },
] as const;

export const NYC_NEIGHBORHOODS = [
  "Chelsea",
  "Flatiron",
  "SoHo",
  "Tribeca",
  "Upper East Side",
  "Upper West Side",
  "Midtown",
  "Hudson Yards",
  "East Village",
  "West Village",
  "Williamsburg",
  "DUMBO",
  "Park Slope",
  "Greenpoint",
  "Long Island City",
  "Noho",
] as const;

export const TIME_OF_DAY = [
  { value: "early-morning", label: "Early Morning", startHour: 5, endHour: 8 },
  { value: "morning", label: "Morning", startHour: 8, endHour: 12 },
  { value: "afternoon", label: "Afternoon", startHour: 12, endHour: 17 },
  { value: "evening", label: "Evening", startHour: 17, endHour: 21 },
  { value: "late-night", label: "Late Night", startHour: 21, endHour: 24 },
] as const;

export const SORT_OPTIONS = [
  { value: "trending", label: "Trending" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "time", label: "Soonest" },
  { value: "spots", label: "Fewest Spots Left" },
] as const;

export const DIFFICULTY_LEVELS = [
  { value: "all", label: "All Levels" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export const APP_NAME = "Open Spots";
export const APP_DESCRIPTION =
  "Find and book available fitness classes near you. No waitlists, no noise — just open spots ready to book.";
