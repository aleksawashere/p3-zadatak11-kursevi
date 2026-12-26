import { db } from "@/db";
import { courses, enrollments } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// GET /api/courses/[id]/enrollments
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    // ZAHTEV 5: kurs ne postoji (404)


    // ZAHTEV 5: vratiti prijave za taj kurs, sortirane po imenu studenta (200)

}

// POST /api/courses/[id]/enrollments
export async function POST(req: Request, { params }: Params) {
    const { id } = await params;
    const { studentName, indexNumber } = (await req.json()) as { studentName: string; indexNumber: string };

    // ZAHTEV 6: ime ili broj indeksa je prazan (400)


    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    // ZAHTEV 6: kurs ne postoji (404)


    const [exists] = await db
        .select()
        .from(enrollments)
        .where(and(eq(enrollments.courseId, id), eq(enrollments.indexNumber, indexNumber)));
    // ZAHTEV 6: student je već prijavljen (409)


    // ZAHTEV 6: upisati prijavu i vratiti je (201)

}
