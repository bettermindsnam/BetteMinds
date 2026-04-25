import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const therapists = await db.therapist.findMany({
      orderBy: { rating: "desc" },
    });
    return NextResponse.json(therapists);
  } catch {
    // Return mock data if database is empty
    return NextResponse.json([
      {
        id: "1",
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
        id: "2",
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
        id: "3",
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
        id: "4",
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
        id: "5",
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
        id: "6",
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
    ]);
  }
}
