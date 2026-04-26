import { db } from "@/lib/db";

async function seed() {
  console.log("🌱 Seeding Gemsweb Digital Tri-Portal...\n");

  // ─── Create Users ───
  const clientUser = await db.user.upsert({
    where: { email: "john.doe@email.com" },
    update: {},
    create: {
      email: "john.doe@email.com",
      name: "John Doe",
      initials: "JD",
      location: "Windhoek, Namibia",
      role: "client",
      plan: "premium",
    },
  });

  const therapistUser = await db.user.upsert({
    where: { email: "shikongo@hpcna.na" },
    update: {},
    create: {
      email: "shikongo@hpcna.na",
      name: "Dr. S. Shikongo",
      initials: "SS",
      location: "Windhoek, Namibia",
      role: "therapist",
      plan: "professional",
    },
  });

  const adminUser = await db.user.upsert({
    where: { email: "admin@Gemsweb Digital.com.na" },
    update: {},
    create: {
      email: "admin@Gemsweb Digital.com.na",
      name: "Admin Nambatu",
      initials: "AN",
      role: "superadmin",
      plan: "admin",
    },
  });

  console.log("✓ Users seeded");

  // ─── Create Profiles ───
  const clientProfile = await db.profile.upsert({
    where: { userId: clientUser.id },
    update: {},
    create: {
      userId: clientUser.id,
      bio: "Looking for support with anxiety management.",
      preferredLanguage: "en",
    },
  });

  const therapistProfile = await db.profile.upsert({
    where: { userId: therapistUser.id },
    update: {},
    create: {
      userId: therapistUser.id,
      bio: "Clinical psychologist specializing in anxiety and depression.",
      preferredLanguage: "en",
    },
  });

  console.log("✓ Profiles seeded");

  // ─── Create Therapist Profiles ───
  const therapists = [
    {
      profileId: therapistProfile.id,
      hpcnaNumber: "HPCNA-PSY-2019-0042",
      specialty: "Clinical Psychology",
      title: "Clinical Psychology",
      description: "Compassionate approach to depression, anxiety, and personal growth. Fluent in Oshiwambo and English.",
      price: 900,
      rating: 5.0,
      reviewCount: 204,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 8,
      languages: "English,Oshiwambo",
      sessionModes: "Video Call,In-Person",
    },
    {
      profileId: therapistProfile.id, // We'll create extra profiles below
      hpcnaNumber: "HPCNA-PSY-2020-0087",
      specialty: "Clinical Psychology",
      title: "Clinical Specialist",
      description: "Focusing on anxiety and corporate burnout management in high-stress environments. 15 years of dedicated practice.",
      price: 850,
      rating: 4.9,
      reviewCount: 127,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 15,
      languages: "English,Afrikaans",
      sessionModes: "Video Call,In-Person",
    },
  ];

  // Create additional therapist user + profile for Dr. Kandjii
  const kandjiiUser = await db.user.upsert({
    where: { email: "kandjii@hpcna.na" },
    update: {},
    create: {
      email: "kandjii@hpcna.na",
      name: "Dr. Martha Kandjii",
      initials: "MK",
      location: "Windhoek, Namibia",
      role: "therapist",
    },
  });

  const kandjiiProfile = await db.profile.upsert({
    where: { userId: kandjiiUser.id },
    update: {},
    create: {
      userId: kandjiiUser.id,
      bio: "Specialist in anxiety and corporate burnout.",
      preferredLanguage: "en",
    },
  });

  // Create Dr. Namupala
  const namupalaUser = await db.user.upsert({
    where: { email: "namupala@hpcna.na" },
    update: {},
    create: {
      email: "namupala@hpcna.na",
      name: "Dr. V. Namupala",
      initials: "VN",
      location: "Oshakati, Namibia",
      role: "therapist",
    },
  });

  const namupalaProfile = await db.profile.upsert({
    where: { userId: namupalaUser.id },
    update: {},
    create: {
      userId: namupalaUser.id,
      bio: "Trauma and family therapy specialist.",
      preferredLanguage: "en",
    },
  });

  // Create Dr. Hengari (pending verification)
  const hengariUser = await db.user.upsert({
    where: { email: "hengari@hpcna.na" },
    update: {},
    create: {
      email: "hengari@hpcna.na",
      name: "Dr. K. Hengari",
      initials: "KH",
      location: "Swakopmund, Namibia",
      role: "therapist",
    },
  });

  const hengariProfile = await db.profile.upsert({
    where: { userId: hengariUser.id },
    update: {},
    create: {
      userId: hengariUser.id,
      bio: "Adolescent psychology specialist.",
      preferredLanguage: "en",
    },
  });

  // Create Dr. Mwilima (pending verification)
  const mwilimaUser = await db.user.upsert({
    where: { email: "mwilima@hpcna.na" },
    update: {},
    create: {
      email: "mwilima@hpcna.na",
      name: "Dr. A. Mwilima",
      initials: "AM",
      location: "Katima Mulilo, Namibia",
      role: "therapist",
    },
  });

  const mwilimaProfile = await db.profile.upsert({
    where: { userId: mwilimaUser.id },
    update: {},
    create: {
      userId: mwilimaUser.id,
      bio: "Grief and loss counseling.",
      preferredLanguage: "en",
    },
  });

  // Create Dr. Ndlovu
  const ndlovuUser = await db.user.upsert({
    where: { email: "ndlovu@hpcna.na" },
    update: {},
    create: {
      email: "ndlovu@hpcna.na",
      name: "Dr. T. Ndlovu",
      initials: "TN",
      location: "Windhoek, Namibia",
      role: "therapist",
    },
  });

  const ndlovuProfile = await db.profile.upsert({
    where: { userId: ndlovuUser.id },
    update: {},
    create: {
      userId: ndlovuUser.id,
      bio: "Couples and relationship therapy.",
      preferredLanguage: "en",
    },
  });

  const allTherapists = [
    {
      profileId: therapistProfile.id,
      hpcnaNumber: "HPCNA-PSY-2019-0042",
      specialty: "Clinical Psychology",
      title: "Clinical Psychology",
      description: "Compassionate approach to depression, anxiety, and personal growth. Fluent in Oshiwambo and English.",
      price: 900,
      rating: 5.0,
      reviewCount: 204,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 8,
      languages: "English,Oshiwambo",
      sessionModes: "Video Call,In-Person",
    },
    {
      profileId: kandjiiProfile.id,
      hpcnaNumber: "HPCNA-PSY-2020-0087",
      specialty: "Clinical Psychology",
      title: "Clinical Specialist",
      description: "Focusing on anxiety and corporate burnout management in high-stress environments. 15 years of dedicated practice.",
      price: 850,
      rating: 4.9,
      reviewCount: 127,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 15,
      languages: "English,Afrikaans",
      sessionModes: "Video Call,In-Person",
    },
    {
      profileId: namupalaProfile.id,
      hpcnaNumber: "HPCNA-PSY-2018-0033",
      specialty: "Trauma & Family Therapy",
      title: "Trauma Recovery",
      description: "Specialized support for family dynamics and trauma resolution with 12 years experience in northern Namibia.",
      price: 720,
      rating: 4.8,
      reviewCount: 89,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 12,
      languages: "English,Oshiwambo",
      sessionModes: "Video Call,Phone Call",
    },
    {
      profileId: hengariProfile.id,
      hpcnaNumber: "HPCNA-PSY-2024-0112",
      specialty: "Adolescent Psychology",
      title: "Youth Counselor",
      description: "Working with teens and young adults navigating identity, academic pressure, and family expectations.",
      price: 680,
      rating: 4.7,
      reviewCount: 56,
      available: true,
      hpcnaVerified: false,
      yearsExperience: 5,
      languages: "English",
      sessionModes: "Video Call",
    },
    {
      profileId: mwilimaProfile.id,
      hpcnaNumber: "HPCNA-PSY-2024-0098",
      specialty: "Grief & Loss Counseling",
      title: "Grief Counselor",
      description: "Supporting individuals through loss, bereavement, and life transitions with cultural sensitivity.",
      price: 650,
      rating: 4.9,
      reviewCount: 73,
      available: false,
      hpcnaVerified: false,
      yearsExperience: 9,
      languages: "English,Silozi",
      sessionModes: "Video Call,Phone Call",
    },
    {
      profileId: ndlovuProfile.id,
      hpcnaNumber: "HPCNA-PSY-2017-0021",
      specialty: "Couples & Relationship Therapy",
      title: "Relationship Therapist",
      description: "Helping couples rebuild trust, improve communication, and strengthen their bond. LGBTQ+ affirming.",
      price: 950,
      rating: 4.8,
      reviewCount: 112,
      available: true,
      hpcnaVerified: true,
      yearsExperience: 10,
      languages: "English,German",
      sessionModes: "Video Call,In-Person",
    },
  ];

  const createdTherapists = [];
  for (const t of allTherapists) {
    const therapist = await db.therapistProfile.create({ data: t });
    createdTherapists.push(therapist);
  }
  console.log("✓ Therapist profiles seeded");

  // ─── Create Verification Queue Entries ───
  // Hengari and Mwilima are pending verification
  await db.verificationQueue.createMany({
    data: [
      {
        therapistId: createdTherapists[3].id, // Hengari
        documentRef: "PSY-2024-0112",
        status: "pending",
      },
      {
        therapistId: createdTherapists[4].id, // Mwilima
        documentRef: "PSY-2024-0098",
        status: "pending",
      },
    ],
  });
  console.log("✓ Verification queue seeded");

  // ─── Create Demo Sessions ───
  await db.session.createMany({
    data: [
      {
        clientId: clientUser.id,
        therapistId: createdTherapists[0].id,
        dateTime: new Date(),
        duration: 50,
        mode: "Video Call",
        status: "confirmed",
      },
      {
        clientId: clientUser.id,
        therapistId: createdTherapists[1].id,
        dateTime: new Date(Date.now() + 2 * 86400000),
        duration: 50,
        mode: "In-Person",
        status: "pending",
      },
      {
        clientId: clientUser.id,
        therapistId: createdTherapists[5].id,
        dateTime: new Date(Date.now() + 3 * 86400000),
        duration: 50,
        mode: "Video Call",
        status: "pending",
      },
    ],
  });
  console.log("✓ Sessions seeded");

  console.log("\n🎉 Gemsweb Digital Tri-Portal seed complete!");
}

seed().catch((e) => {
  console.error("Seed error:", e);
  process.exit(1);
});

