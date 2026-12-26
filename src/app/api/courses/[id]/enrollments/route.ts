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
    if (!course) {
        return NextResponse.json({ error: "Kurs ne postoji" }, { status: 404 });
    }

    // ZAHTEV 5: vratiti prijave za taj kurs, sortirane po imenu studenta (200)
    const data = await db
        .select({ id: enrollments.id, studentName: enrollments.studentName, indexNumber: enrollments.indexNumber })
        .from(enrollments)
        .where(eq(enrollments.courseId, id))
        .orderBy(enrollments.studentName);

    return NextResponse.json(data);
}

// POST /api/courses/[id]/enrollments
export async function POST(req: Request, { params }: Params) {
    const { id } = await params;
    const { studentName, indexNumber } = (await req.json()) as { studentName: string; indexNumber: string };

    // ZAHTEV 6: ime ili broj indeksa je prazan (400)
    if (!studentName || !indexNumber) {
        return NextResponse.json({ error: "Ime i broj indeksa su obavezni" }, { status: 400 });
    }

    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    // ZAHTEV 6: kurs ne postoji (404)
    if (!course) {
        return NextResponse.json({ error: "Kurs ne postoji" }, { status: 404 });
    }

    const [exists] = await db
        .select()
        .from(enrollments)
        .where(and(eq(enrollments.courseId, id), eq(enrollments.indexNumber, indexNumber)));
    // ZAHTEV 6: student je već prijavljen (409)
    if (exists) {
        return NextResponse.json({ error: "Student je već prijavljen" }, { status: 409 });
    }

    // ZAHTEV 6: upisati prijavu i vratiti je (201)
    const [enrollment] = await db
        .insert(enrollments)
        .values({ courseId: id, studentName, indexNumber })
        .returning();

    return NextResponse.json(enrollment, { status: 201 });
}
