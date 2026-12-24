import { db } from "@/db";
import { courses, enrollments } from "@/db/schema";
import { EnrollmentDto } from "@/shared/types";
import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// GET /api/courses/[id]/enrollments – prijavljeni studenti, po imenu: 404 / 200
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    if (!course) {
        return NextResponse.json({ error: "Kurs ne postoji" }, { status: 404 });
    }

    const data: EnrollmentDto[] = await db
        .select({ id: enrollments.id, studentName: enrollments.studentName, indexNumber: enrollments.indexNumber })
        .from(enrollments)
        .where(eq(enrollments.courseId, id))
        .orderBy(enrollments.studentName);

    return NextResponse.json(data);
}

type NewEnrollment = { studentName?: string; indexNumber?: string };

// POST /api/courses/[id]/enrollments – nova prijava: 400 / 404 / 409 / 201
export async function POST(req: Request, { params }: Params) {
    const { id } = await params;
    const { studentName, indexNumber } = (await req.json()) as NewEnrollment;

    if (!studentName?.trim() || !indexNumber?.trim()) {
        return NextResponse.json({ error: "Ime i broj indeksa su obavezni" }, { status: 400 });
    }

    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    if (!course) {
        return NextResponse.json({ error: "Kurs ne postoji" }, { status: 404 });
    }

    const [exists] = await db
        .select()
        .from(enrollments)
        .where(and(eq(enrollments.courseId, id), eq(enrollments.indexNumber, indexNumber.trim())));
    if (exists) {
        return NextResponse.json({ error: "Student je već prijavljen" }, { status: 409 });
    }

    const [enrollment] = await db
        .insert(enrollments)
        .values({ courseId: id, studentName: studentName.trim(), indexNumber: indexNumber.trim() })
        .returning();

    return NextResponse.json(enrollment, { status: 201 });
}
