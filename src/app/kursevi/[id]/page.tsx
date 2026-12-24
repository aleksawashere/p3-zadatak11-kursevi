import { CourseDto } from "@/app/api/courses/route";
import EnrollmentForm from "@/components/EnrollmentForm";
import EnrollmentItem from "@/components/EnrollmentItem";
import { EnrollmentDto } from "@/shared/types";

export default async function KursPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const res = await fetch(`${process.env.API_URL}/api/courses/${id}`, { cache: "no-store" });
    if (!res.ok) {
        return <p className="p-6">Kurs nije pronađen.</p>;
    }
    const course = (await res.json()) as CourseDto;

    const eRes = await fetch(`${process.env.API_URL}/api/courses/${id}/enrollments`, { cache: "no-store" });
    const enrollments = (await eRes.json()) as EnrollmentDto[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="text-2xl font-bold">{course.title}</h1>
            <p className="mb-4 text-gray-500">{course.teacher}</p>

            <h2 className="mb-2 text-xl font-semibold">Prijavljeno: {enrollments.length}</h2>
            {enrollments.length === 0 ? (
                <p>Nema prijavljenih.</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {enrollments.map((e) => (
                        <EnrollmentItem key={e.id} studentName={e.studentName} indexNumber={e.indexNumber} />
                    ))}
                </ul>
            )}

            <EnrollmentForm courseId={course.id} />
        </main>
    );
}
