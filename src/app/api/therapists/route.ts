import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const therapists = await db.therapistProfile.findMany({
      include: {
        profile: {
          include: {
            user: true,
          },
        },
      },
      orderBy: { rating: "desc" },
    });

    const formatted = therapists.map((t) => ({
      id: t.id,
      initials: t.profile.user.initials || "??",
      name: t.profile.user.name || "Unknown",
      title: t.title,
      location: t.profile.user.location || "Namibia",
      specialty: t.specialty,
      description: t.description,
      price: t.price,
      rating: t.rating,
      reviewCount: t.reviewCount,
      available: t.available,
      hpcnaVerified: t.hpcnaVerified,
      hpcnaNumber: t.hpcnaNumber,
      yearsExperience: t.yearsExperience,
      languages: t.languages ? t.languages.split(",") : [],
      modes: t.sessionModes ? t.sessionModes.split(",") : ["Video Call"],
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Error fetching therapists:", error);
    return NextResponse.json([], { status: 500 });
  }
}
