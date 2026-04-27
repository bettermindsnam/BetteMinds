import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { role, metadata } = body;

    // 1. Update core user data
    await db.user.update({
      where: { id: session.user.id },
      data: {
        role: role,
        onboardingComplete: true,
        concerns: metadata.concerns?.join(","),
        preferredLanguages: metadata.languages?.join(","),
      },
    });

    // 2. Handle role-specific profiles
    if (role === "therapist") {
      const profile = await db.profile.upsert({
        where: { userId: session.user.id },
        update: { bio: metadata.bio },
        create: {
          userId: session.user.id,
          bio: metadata.bio,
        },
      });

      await db.therapistProfile.upsert({
        where: { profileId: profile.id },
        update: {
          hpcnaNumber: metadata.hpcna,
          specialty: metadata.specialty,
          title: metadata.title,
          price: parseInt(metadata.rate) || 0,
          languages: metadata.languages?.join(","),
          bankName: metadata.bankName,
          accountNumber: metadata.accountNumber,
          branchCode: metadata.branchCode,
          accountHolder: metadata.accountHolder,
          profileStatus: "draft", // Pending verification
        },
        create: {
          profileId: profile.id,
          hpcnaNumber: metadata.hpcna,
          specialty: metadata.specialty,
          title: metadata.title,
          description: metadata.bio || "No description provided",
          price: parseInt(metadata.rate) || 0,
          languages: metadata.languages?.join(","),
          bankName: metadata.bankName,
          accountNumber: metadata.accountNumber,
          branchCode: metadata.branchCode,
          accountHolder: metadata.accountHolder,
          profileStatus: "draft",
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json({ error: "Failed to complete onboarding" }, { status: 500 });
  }
}
