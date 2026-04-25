import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const queue = await db.verificationQueue.findMany({
      include: {
        therapist: {
          include: {
            profile: {
              include: {
                user: true,
              },
            },
          },
        },
      },
      orderBy: { submittedAt: "desc" },
    });

    const formatted = queue.map((item) => ({
      id: item.id,
      therapistId: item.therapistId,
      therapistName: item.therapist.profile.user.name || "Unknown",
      therapistInitials: item.therapist.profile.user.initials || "??",
      hpcnaNumber: item.therapist.hpcnaNumber,
      documentRef: item.documentRef || "N/A",
      specialty: item.therapist.specialty,
      submittedAt: item.submittedAt.toISOString(),
      status: item.status,
      rejectionReason: item.rejectionReason,
      reviewedAt: item.reviewedAt?.toISOString(),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Error fetching verification queue:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { therapistId, action, rejectionReason } = body;

    if (!therapistId || !action) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (action === "approve") {
      await db.verificationQueue.update({
        where: { therapistId },
        data: {
          status: "approved",
          reviewedAt: new Date(),
        },
      });

      await db.therapistProfile.update({
        where: { id: therapistId },
        data: {
          hpcnaVerified: true,
          available: true,
        },
      });

      return NextResponse.json({ success: true, action: "approved" });
    }

    if (action === "reject") {
      await db.verificationQueue.update({
        where: { therapistId },
        data: {
          status: "rejected",
          rejectionReason: rejectionReason || "Did not meet HPCNA requirements",
          reviewedAt: new Date(),
        },
      });

      return NextResponse.json({ success: true, action: "rejected" });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error processing verification:", error);
    return NextResponse.json(
      { error: "Failed to process verification" },
      { status: 500 }
    );
  }
}
