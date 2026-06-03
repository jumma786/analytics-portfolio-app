import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";

const waitlistSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.email(),
  teamName: z.string().max(100).optional().or(z.literal("")),
  notes: z.string().max(200).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const payload = waitlistSchema.parse(await request.json());
    const sql = getDb();

    await sql`
      insert into interest_submissions (full_name, email, team_name, notes)
      values (${payload.fullName}, ${payload.email}, ${payload.teamName || null}, ${payload.notes || null})
      on conflict (email)
      do update set
        full_name = excluded.full_name,
        team_name = excluded.team_name,
        notes = excluded.notes,
        created_at = now()
    `;

    return NextResponse.json({
      message: "Your setup request is saved. Check the interest_submissions table for the new row.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save your request.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}