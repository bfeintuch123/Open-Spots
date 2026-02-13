import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { studios } from "./data/studios";
import { instructors } from "./data/instructors";
import { generateClasses } from "./data/classes";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Clear existing data
  await prisma.booking.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.fitnessClass.deleteMany();
  await prisma.instructor.deleteMany();
  await prisma.studio.deleteMany();

  console.log("Cleared existing data.");

  // 2. Seed studios
  for (const studio of studios) {
    await prisma.studio.create({ data: studio });
  }
  console.log(`Seeded ${studios.length} studios.`);

  // 3. Seed instructors
  for (const instructorData of instructors) {
    const { studioSlug, ...data } = instructorData;
    const studio = await prisma.studio.findUnique({
      where: { slug: studioSlug },
    });
    if (!studio) {
      console.warn(`Studio not found for slug: ${studioSlug}`);
      continue;
    }
    await prisma.instructor.create({
      data: { ...data, studioId: studio.id },
    });
  }
  console.log(`Seeded ${instructors.length} instructors.`);

  // 4. Seed classes
  const classesData = generateClasses();
  for (const classData of classesData) {
    const { studioSlug, instructorName, ...data } = classData;
    const studio = await prisma.studio.findUnique({
      where: { slug: studioSlug },
    });
    if (!studio) {
      console.warn(`Studio not found for class: ${data.name}`);
      continue;
    }
    const instructor = await prisma.instructor.findFirst({
      where: { name: instructorName, studioId: studio.id },
    });
    if (!instructor) {
      console.warn(
        `Instructor "${instructorName}" not found at ${studio.name}`
      );
      continue;
    }
    await prisma.fitnessClass.create({
      data: {
        ...data,
        studioId: studio.id,
        instructorId: instructor.id,
      },
    });
  }
  console.log(`Seeded ${classesData.length} classes.`);

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
