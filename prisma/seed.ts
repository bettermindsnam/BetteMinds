import { db } from "@/lib/db";

async function seed() {
  // Seed therapists if table is empty
  const existing = await db.therapist.count();
  if (existing === 0) {
    await db.therapist.createMany({
      data: [
        {
          initials: "MK",
          name: "Dr. Martha Kandjii",
          title: "Clinical Specialist",
          location: "Windhoek",
          specialty: "Clinical Psychology",
          description: "Focusing on anxiety and corporate burnout management in high-stress environments. 15 years of dedicated practice.",
          price: 850,
          rating: 4.9,
          reviewCount: 127,
          available: true,
          hpcnaVerified: true,
        },
        {
          initials: "VN",
          name: "Dr. V. Namupala",
          title: "Trauma Recovery",
          location: "Oshakati",
          specialty: "Trauma & Family Therapy",
          description: "Specialized support for family dynamics and trauma resolution with 12 years experience in northern Namibia.",
          price: 720,
          rating: 4.8,
          reviewCount: 89,
          available: true,
          hpcnaVerified: true,
        },
        {
          initials: "SS",
          name: "Dr. S. Shikongo",
          title: "Clinical Psychology",
          location: "Windhoek",
          specialty: "Clinical Psychology",
          description: "Compassionate approach to depression, anxiety, and personal growth. Fluent in Oshiwambo and English.",
          price: 900,
          rating: 5.0,
          reviewCount: 204,
          available: true,
          hpcnaVerified: true,
        },
        {
          initials: "KH",
          name: "Dr. K. Hengari",
          title: "Youth Counselor",
          location: "Swakopmund",
          specialty: "Adolescent Psychology",
          description: "Working with teens and young adults navigating identity, academic pressure, and family expectations.",
          price: 680,
          rating: 4.7,
          reviewCount: 56,
          available: true,
          hpcnaVerified: true,
        },
        {
          initials: "AM",
          name: "Dr. A. Mwilima",
          title: "Grief Counselor",
          location: "Katima Mulilo",
          specialty: "Grief & Loss Counseling",
          description: "Supporting individuals through loss, bereavement, and life transitions with cultural sensitivity.",
          price: 650,
          rating: 4.9,
          reviewCount: 73,
          available: false,
          hpcnaVerified: true,
        },
        {
          initials: "TN",
          name: "Dr. T. Ndlovu",
          title: "Relationship Therapist",
          location: "Windhoek",
          specialty: "Couples & Relationship Therapy",
          description: "Helping couples rebuild trust, improve communication, and strengthen their bond. LGBTQ+ affirming.",
          price: 950,
          rating: 4.8,
          reviewCount: 112,
          available: true,
          hpcnaVerified: true,
        },
      ],
    });
    console.log("✓ Seeded therapists");
  } else {
    console.log("  Therapists already exist, skipping seed");
  }

  // Seed demo user if table is empty
  const existingUsers = await db.user.count();
  if (existingUsers === 0) {
    await db.user.create({
      data: {
        email: "john.doe@email.com",
        name: "John Doe",
        initials: "JD",
        location: "Windhoek, Namibia",
        plan: "premium",
        anonymousMode: true,
        dataSharing: true,
        notifications: true,
        sessionReminders: true,
        marketingEmails: false,
      },
    });
    console.log("✓ Seeded demo user");
  } else {
    console.log("  Users already exist, skipping seed");
  }
}

seed()
  .then(() => {
    console.log("Seed complete");
  })
  .catch((e) => {
    console.error("Seed error:", e);
  });
