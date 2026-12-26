import { CourseDto } from "@/app/api/courses/route";
import EnrollmentForm from "@/components/EnrollmentForm";
import EnrollmentItem from "@/components/EnrollmentItem";
import { EnrollmentDto } from "@/shared/types";

export default async function KursPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // ZAHTEV 7: učitati kurs; ako ne postoji, vratiti tekst „Kurs nije pronađen.”
    const res = await fetch(`${process.env.API_URL}/api/courses/${id}`, { cache: "no-store" });
    if (!res.ok) {
        return <p>Kurs nije pronađen.</p>;
    }
    const course = (await res.json()) as CourseDto;

    // ZAHTEV 7: učitati prijave za taj kurs
    const eRes = await fetch(`${process.env.API_URL}/api/courses/${id}/enrollments`, { cache: "no-store" });
    const enrollments = (await eRes.json()) as EnrollmentDto[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            {/* ZAHTEV 7: naslov, nastavnik, broj prijavljenih i tekst kada ih nema */}
            <h1 className="text-2xl font-bold">{course.title}</h1>
            <p>{course.teacher}</p>
            <h2>Prijavljeno: {enrollments.length}</h2>
            {enrollments.length === 0 && <p>Nema prijavljenih.</p>}
            <ul className="flex flex-col gap-2">
                {/* ZAHTEV 8: prikazati svaku prijavu komponentom EnrollmentItem */}
                {enrollments.map((e) => (
                    <EnrollmentItem key={e.id} studentName={e.studentName} indexNumber={e.indexNumber} />
                ))}
            </ul>
            {/* ZAHTEV 8: forma za prijavu */}
            <EnrollmentForm courseId={course.id} />
        </main>
    );
}
