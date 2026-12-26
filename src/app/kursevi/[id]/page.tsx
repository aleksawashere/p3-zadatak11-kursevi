import { CourseDto } from "@/app/api/courses/route";
import EnrollmentForm from "@/components/EnrollmentForm";
import EnrollmentItem from "@/components/EnrollmentItem";
import { EnrollmentDto } from "@/shared/types";

export default async function KursPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // ZAHTEV 7: učitati kurs; ako ne postoji, vratiti tekst „Kurs nije pronađen.”


    // ZAHTEV 7: učitati prijave za taj kurs


    return (
        <main className="mx-auto max-w-3xl p-6">
            {/* ZAHTEV 7: naslov, nastavnik, broj prijavljenih i tekst kada ih nema */}
            <ul className="flex flex-col gap-2">
                {/* ZAHTEV 8: prikazati svaku prijavu komponentom EnrollmentItem */}
            </ul>
            {/* ZAHTEV 8: forma za prijavu */}
        </main>
    );
}
