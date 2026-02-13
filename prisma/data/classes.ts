// Generates class times relative to "today" so mock data always looks fresh
function daysFromNow(days: number, hour: number, minute: number = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date;
}

function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}

interface ClassData {
  name: string;
  description: string;
  classType: string;
  startTime: Date;
  durationMin: number;
  endTime: Date;
  totalSpots: number;
  spotsLeft: number;
  price: number;
  difficulty: string;
  intensity: number;
  tags: string;
  isTrending: boolean;
  isFeatured: boolean;
  bookingCount: number;
  studioSlug: string;
  instructorName: string;
}

export function generateClasses(): ClassData[] {
  const classes: ClassData[] = [];

  // Helper to add a class
  function addClass(
    name: string,
    classType: string,
    description: string,
    dayOffset: number,
    hour: number,
    minute: number,
    durationMin: number,
    totalSpots: number,
    spotsLeft: number,
    price: number,
    difficulty: string,
    intensity: number,
    tags: string[],
    studioSlug: string,
    instructorName: string,
    isTrending: boolean = false,
    isFeatured: boolean = false,
    bookingCount: number = 0
  ) {
    const startTime = daysFromNow(dayOffset, hour, minute);
    classes.push({
      name,
      description,
      classType,
      startTime,
      durationMin,
      endTime: addMinutes(startTime, durationMin),
      totalSpots,
      spotsLeft,
      price,
      difficulty,
      intensity,
      tags: JSON.stringify(tags),
      isTrending,
      isFeatured,
      bookingCount,
      studioSlug,
      instructorName,
    });
  }

  // ── Today's Classes ──

  addClass(
    "Power Vinyasa Flow",
    "yoga",
    "A dynamic, music-driven yoga class building heat and strength through creative sequencing. Heated room, hip-hop soundtrack.",
    0, 7, 0, 60, 30, 3,
    36, "intermediate", 4,
    ["heated", "music-driven", "vinyasa"],
    "y7-studio-flatiron", "Maya Chen",
    true, true, 245
  );

  addClass(
    "The Full Body",
    "hiit",
    "Barry's signature class: alternating between treadmill and floor. Run hard, lift heavy, leave everything in the Red Room.",
    0, 6, 15, 50, 40, 2,
    38, "advanced", 5,
    ["treadmill", "strength", "high-intensity"],
    "barrys-chelsea", "Anja Garcia",
    true, false, 389
  );

  addClass(
    "Soul Survivor Ride",
    "cycling",
    "A challenging, rhythm-based cycling class set to a carefully curated playlist. Sprints, climbs, and choreography on the bike.",
    0, 9, 30, 45, 62, 8,
    36, "intermediate", 4,
    ["rhythm-based", "candlelit", "high-energy"],
    "soulcycle-hudson-yards", "Charlee Atkins",
    true, false, 312
  );

  addClass(
    "Megaformer Full Body",
    "pilates",
    "50 minutes of slow, controlled movements on the Megaformer machine. Targets every muscle group through constant tension and micro-movements.",
    0, 8, 0, 50, 14, 1,
    40, "intermediate", 4,
    ["megaformer", "slow-burn", "core"],
    "solidcore-tribeca", "Lauren Kleban",
    true, true, 456
  );

  addClass(
    "10 Rounds Boxing",
    "boxing",
    "6 rounds at the aqua bag + 4 rounds on the floor. Boxing-inspired combos, strength work, and core. No experience needed.",
    0, 12, 0, 45, 36, 12,
    34, "all", 4,
    ["boxing", "full-body", "beginner-friendly"],
    "rumble-boxing-midtown", "Noah Neiman",
    false, false, 178
  );

  addClass(
    "Functional HIIT",
    "hiit",
    "Small group functional training with kettlebells, dumbbells, and bodyweight. High intensity, proper form, maximum results.",
    0, 17, 30, 50, 16, 5,
    35, "intermediate", 4,
    ["kettlebell", "functional", "small-group"],
    "fhitting-room-flatiron", "Kari Saitowitz",
    false, false, 156
  );

  addClass(
    "Peloton Live: Pop Ride",
    "cycling",
    "A live taping ride with Cody. Pop hits, positive vibes, and a full-body cardio experience. You might end up on camera!",
    0, 18, 0, 30, 40, 15,
    20, "all", 3,
    ["pop-music", "live-taping", "fun"],
    "peloton-studio-chelsea", "Cody Rigsby",
    true, false, 523
  );

  addClass(
    "Hot Power Yoga",
    "yoga",
    "Heated room, powerful sequences. Build strength and flexibility while sweating it out. Traditional sun salutations meet modern flows.",
    0, 19, 0, 75, 28, 7,
    32, "intermediate", 3,
    ["heated", "power", "vinyasa"],
    "modo-yoga-noho", "Sarah Park",
    false, false, 134
  );

  // ── Tomorrow's Classes ──

  addClass(
    "Arms & Abs",
    "hiit",
    "Barry's targeted class focusing on upper body and core. Treadmill intervals paired with dedicated arm and ab floor work.",
    1, 6, 0, 50, 40, 11,
    38, "intermediate", 4,
    ["treadmill", "upper-body", "core"],
    "barrys-chelsea", "Derek DeGrazio",
    false, true, 287
  );

  addClass(
    "Candlelit Flow",
    "yoga",
    "Slow-burn yoga in candlelight with hip-hop beats. Find your edge in extended holds while the bass drops.",
    1, 7, 30, 60, 30, 6,
    36, "all", 3,
    ["candlelit", "hip-hop", "slow-burn"],
    "y7-studio-flatiron", "Tai Beauchamp",
    true, false, 201
  );

  addClass(
    "Classic Ride",
    "cycling",
    "The signature SoulCycle experience. 45 minutes of cardio, weights, and choreography to a fire playlist in a dark, candlelit studio.",
    1, 9, 0, 45, 62, 4,
    36, "all", 3,
    ["classic", "candlelit", "weights"],
    "soulcycle-hudson-yards", "Jess King",
    true, false, 334
  );

  addClass(
    "Pilates Reformer Intro",
    "pilates",
    "New to Solidcore? This class covers the fundamentals of the Megaformer at a slightly slower pace. Perfect starting point.",
    1, 10, 0, 50, 14, 9,
    35, "beginner", 2,
    ["megaformer", "intro", "fundamentals"],
    "solidcore-tribeca", "Ryan Mitchell",
    false, false, 98
  );

  addClass(
    "Pure Barre Classic",
    "barre",
    "The original Pure Barre format. Isometric movements at the barre, on the mat, and with light weights. Small movements, big results.",
    1, 8, 0, 50, 24, 10,
    32, "all", 2,
    ["barre", "toning", "low-impact"],
    "pure-barre-ues", "Emily Johnson",
    false, false, 87
  );

  addClass(
    "Strength & Sculpt",
    "strength",
    "DogPound's signature small-group strength class. Heavy lifting, supersets, and targeted muscle work with expert coaching.",
    1, 11, 0, 60, 8, 2,
    65, "intermediate", 4,
    ["strength", "lifting", "small-group"],
    "dogpound-uws", "Kirk Myers",
    false, true, 67
  );

  addClass(
    "Brooklyn Brawl",
    "boxing",
    "High-energy boxing class with a Brooklyn attitude. Combos, conditioning, and core work. Gloves provided.",
    1, 18, 30, 45, 36, 14,
    34, "all", 4,
    ["boxing", "high-energy", "conditioning"],
    "rumble-boxing-williamsburg", "Maria Torres",
    false, false, 145
  );

  addClass(
    "Katonah Yoga",
    "yoga",
    "A unique blend of Hatha, Kundalini, and Taoist theory. Prop-heavy, alignment-focused, and deeply meditative.",
    1, 17, 0, 75, 22, 8,
    30, "all", 2,
    ["katonah", "alignment", "props"],
    "sky-ting-yoga-dumbo", "Krissy Jones",
    false, false, 176
  );

  addClass(
    "Dance Cardio Burn",
    "dance",
    "High-energy dance workout that feels like a party. Pop, hip-hop, and electronic music paired with fun choreography.",
    1, 19, 0, 55, 20, 7,
    28, "all", 3,
    ["dance", "cardio", "party"],
    "body-by-simone-park-slope", "Simone De La Rue",
    false, false, 112
  );

  // ── Day 2 ──

  addClass(
    "WOD: Murph Prep",
    "strength",
    "CrossFit workout of the day focused on building up to the Murph benchmark. Pull-ups, push-ups, squats, and running.",
    2, 6, 30, 60, 20, 6,
    30, "intermediate", 5,
    ["crossfit", "benchmark", "full-body"],
    "crossfit-greenpoint", "Jake Thompson",
    false, false, 89
  );

  addClass(
    "Power Vinyasa",
    "yoga",
    "Breathe, flow, sweat. An energizing vinyasa practice building up to peak poses through creative sequences.",
    2, 8, 0, 60, 25, 12,
    22, "intermediate", 3,
    ["vinyasa", "power", "breath-focused"],
    "yoga-agora-lic", "Lisa Nguyen",
    false, false, 56
  );

  addClass(
    "Chest, Back & Abs",
    "hiit",
    "Barry's focused class targeting chest, back, and abs. Push/pull floor work paired with incline treadmill intervals.",
    2, 7, 0, 50, 40, 8,
    38, "intermediate", 5,
    ["treadmill", "push-pull", "core"],
    "barrys-chelsea", "Anja Garcia",
    true, false, 312
  );

  addClass(
    "Peloton Live: HIIT Run",
    "running",
    "Sprint intervals on the Peloton Tread. Short bursts of all-out effort followed by active recovery. 30 intense minutes.",
    2, 12, 30, 30, 30, 11,
    20, "intermediate", 5,
    ["running", "intervals", "tread"],
    "peloton-studio-chelsea", "Robin Arzon",
    true, false, 445
  );

  addClass(
    "Deep Stretch & Recovery",
    "stretch",
    "A gentle, restorative class focused on deep stretching and mobility. Perfect for recovery days. Props and bolsters provided.",
    2, 19, 0, 60, 25, 16,
    22, "all", 1,
    ["restorative", "stretch", "recovery"],
    "yoga-agora-lic", "Lisa Nguyen",
    false, false, 34
  );

  // ── Day 3 ──

  addClass(
    "Megaformer Lower Body",
    "pilates",
    "Glutes, thighs, and calves on the Megaformer. Slow tempo, maximum burn. You will shake, and that is the point.",
    3, 6, 0, 50, 14, 3,
    40, "intermediate", 4,
    ["megaformer", "lower-body", "glutes"],
    "solidcore-tribeca", "Lauren Kleban",
    true, false, 398
  );

  addClass(
    "HIIT & Hills",
    "cycling",
    "An interval-focused ride alternating between flat sprints and steep climbs. Resistance heavy and music loud.",
    3, 7, 0, 45, 62, 18,
    36, "intermediate", 5,
    ["intervals", "hills", "high-intensity"],
    "soulcycle-hudson-yards", "Charlee Atkins",
    false, false, 267
  );

  addClass(
    "Flow & Let Go",
    "yoga",
    "Hip-hop yoga flow designed to release tension and build mobility. Candlelit, heated, and deeply satisfying.",
    3, 9, 0, 60, 30, 9,
    36, "all", 3,
    ["heated", "hip-hop", "restorative"],
    "y7-studio-flatiron", "Maya Chen",
    false, false, 187
  );

  addClass(
    "Kettlebell Circuit",
    "hiit",
    "Fast-paced kettlebell circuit training. Swings, cleans, snatches, and presses in timed intervals. Functional strength at its finest.",
    3, 12, 0, 50, 16, 7,
    35, "intermediate", 4,
    ["kettlebell", "circuit", "functional"],
    "fhitting-room-flatiron", "Eric Salvador",
    false, false, 134
  );

  addClass(
    "Empower Barre",
    "barre",
    "Pure Barre's cardio-infused format. Higher intensity, bigger movements, more resistance. Barre meets HIIT.",
    3, 17, 0, 50, 24, 5,
    32, "intermediate", 3,
    ["barre", "cardio", "high-intensity"],
    "pure-barre-ues", "Emily Johnson",
    false, false, 76
  );

  addClass(
    "Shadowboxing HIIT",
    "boxing",
    "No bag needed — pure shadowboxing cardio combined with bodyweight HIIT. Fast combos, high intensity, total sweat.",
    3, 18, 0, 45, 36, 20,
    34, "all", 4,
    ["shadowboxing", "cardio", "bodyweight"],
    "rumble-boxing-midtown", "Noah Neiman",
    false, false, 156
  );

  // ── Day 4 ──

  addClass(
    "The Run",
    "running",
    "50 minutes on the treadmill. Speed work, hill intervals, and endurance. Barry's most running-focused format.",
    4, 5, 45, 50, 40, 13,
    38, "intermediate", 5,
    ["treadmill", "running", "endurance"],
    "barrys-chelsea", "Derek DeGrazio",
    false, false, 198
  );

  addClass(
    "Slow Flow & Meditation",
    "yoga",
    "Begin with a gentle vinyasa flow, ending with guided meditation and breathwork. The perfect wind-down for your week.",
    4, 19, 30, 75, 22, 11,
    30, "all", 1,
    ["slow-flow", "meditation", "breathwork"],
    "sky-ting-yoga-dumbo", "Krissy Jones",
    false, false, 143
  );

  addClass(
    "Sculpt & Tone",
    "dance",
    "Dance-inspired sculpting class using light weights and resistance bands. Targets arms, abs, and legs through fun choreography.",
    4, 10, 0, 55, 20, 8,
    28, "all", 2,
    ["dance", "sculpt", "toning"],
    "body-by-simone-park-slope", "Simone De La Rue",
    false, false, 94
  );

  addClass(
    "Olympic Lifting",
    "strength",
    "Focused on clean & jerk and snatch technique. Skill work followed by lifting at working weights. All levels welcome.",
    4, 17, 0, 60, 12, 4,
    30, "intermediate", 4,
    ["olympic-lifting", "technique", "barbell"],
    "crossfit-greenpoint", "Jake Thompson",
    false, false, 67
  );

  addClass(
    "Peloton Live: Pop Ride",
    "cycling",
    "Chart-topping hits meet world-class coaching. Cody's signature pop ride is the ultimate mood booster on the bike.",
    4, 18, 30, 30, 40, 6,
    20, "all", 3,
    ["pop-music", "live-taping", "fun"],
    "peloton-studio-chelsea", "Cody Rigsby",
    true, false, 498
  );

  // ── Day 5 ──

  addClass(
    "Weekend Warrior HIIT",
    "hiit",
    "A special Saturday morning HIIT class that combines the best of Barry's formats. Full body, all out, no regrets.",
    5, 8, 0, 50, 40, 2,
    38, "advanced", 5,
    ["full-body", "special", "high-intensity"],
    "barrys-chelsea", "Anja Garcia",
    true, true, 445
  );

  addClass(
    "Community Ride",
    "cycling",
    "SoulCycle's most popular Saturday morning ride. Uplifting music, community vibes, and a ride that sets the tone for your weekend.",
    5, 9, 30, 45, 62, 5,
    36, "all", 3,
    ["community", "weekend", "uplifting"],
    "soulcycle-hudson-yards", "Jess King",
    true, false, 378
  );

  addClass(
    "Vinyasa & Vinyl",
    "yoga",
    "Saturday morning yoga set to vinyl records. A curated selection of soul, funk, and jazz paired with a fluid vinyasa practice.",
    5, 10, 0, 60, 30, 14,
    36, "all", 2,
    ["vinyl", "soul", "mellow"],
    "y7-studio-flatiron", "Tai Beauchamp",
    false, false, 167
  );

  addClass(
    "Partner Boxing",
    "boxing",
    "Grab a friend and box together. Partner drills, mitt work, and team conditioning. Double the fun, double the sweat.",
    5, 11, 0, 45, 36, 16,
    34, "all", 3,
    ["partner", "mitt-work", "fun"],
    "rumble-boxing-williamsburg", "Maria Torres",
    false, false, 98
  );

  addClass(
    "Hot Modo Flow",
    "yoga",
    "The signature Modo heated class. A set sequence that builds strength, flexibility, and endurance. Room at 103 degrees.",
    5, 9, 0, 90, 35, 10,
    32, "intermediate", 4,
    ["heated", "set-sequence", "endurance"],
    "modo-yoga-noho", "Sarah Park",
    false, false, 187
  );

  addClass(
    "DogPound Small Group",
    "strength",
    "Exclusive 4-person strength session. Personalized attention, heavy weights, and a trainer who pushes you past your limits.",
    5, 14, 0, 60, 4, 1,
    85, "advanced", 5,
    ["small-group", "premium", "strength"],
    "dogpound-uws", "Kirk Myers",
    false, true, 45
  );

  // ── Day 6 ──

  addClass(
    "Sunday Reset Flow",
    "yoga",
    "A gentle, nurturing Sunday morning flow to reset body and mind. Longer holds, deeper stretches, calming playlist.",
    6, 10, 0, 75, 30, 18,
    36, "all", 1,
    ["gentle", "restorative", "sunday"],
    "y7-studio-flatiron", "Maya Chen",
    false, false, 145
  );

  addClass(
    "Solidcore Full Body Blend",
    "pilates",
    "The ultimate Megaformer class hitting upper body, lower body, and core in a perfectly balanced sequence.",
    6, 9, 0, 50, 14, 6,
    40, "all", 3,
    ["megaformer", "full-body", "balanced"],
    "solidcore-tribeca", "Ryan Mitchell",
    false, false, 234
  );

  addClass(
    "Sunday Strength",
    "strength",
    "A focused strength session to close out the week. Compound movements, controlled tempo, and expert guidance.",
    6, 11, 0, 60, 16, 8,
    35, "intermediate", 3,
    ["strength", "compound", "sunday"],
    "fhitting-room-flatiron", "Kari Saitowitz",
    false, false, 89
  );

  addClass(
    "Peloton Live: Sundays with Love",
    "cycling",
    "Robin's signature Sunday ride. Gospel, R&B, and inspirational coaching. End your week on the highest note.",
    6, 10, 30, 45, 40, 3,
    20, "all", 3,
    ["sunday", "inspirational", "gospel"],
    "peloton-studio-chelsea", "Robin Arzon",
    true, false, 512
  );

  addClass(
    "Open Gym WOD",
    "strength",
    "Sunday open gym with a programmed WOD. Complete at your own pace with coaching available. Community atmosphere.",
    6, 9, 0, 90, 30, 22,
    25, "all", 3,
    ["open-gym", "self-paced", "community"],
    "crossfit-greenpoint", "Jake Thompson",
    false, false, 45
  );

  return classes;
}
