import { db } from "@/db";
import { courses, teachers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

// GET /api/courses/[id] – jedan kurs sa imenom nastavnika: 404 / 200
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    const [course] = await db
        .select({ id: courses.id, title: courses.title, espb: courses.espb, active: courses.active, teacher: teachers.name })
        .from(courses)
        .innerJoin(teachers, eq(courses.teacherId, teachers.id))
        .where(eq(courses.id, id));

    if (!course) {
        return NextResponse.json({ error: "Kurs ne postoji" }, { status: 404 });
    }
    return NextResponse.json(course);
}
