"use client";

import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react";

export default function EnrollmentForm({ courseId }: { courseId: string }) {
    const router = useRouter();
    const [studentName, setStudentName] = useState("");
    const [indexNumber, setIndexNumber] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        setError("");

        // ZAHTEV 8: poslati POST sa studentName i indexNumber
        const res = await fetch(`/api/courses/${courseId}/enrollments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studentName, indexNumber }),
        });

        // ZAHTEV 8: neuspeh, upisati poruku iz odgovora u error
        if (!res.ok) {
            const data = await res.json();
            setError(data.error);
            return;
        }

        // ZAHTEV 8: uspeh, isprazniti polja i osvežiti stranicu
        setStudentName("");
        setIndexNumber("");
        router.refresh();
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-2">
            <input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Ime i prezime" className="rounded border px-2 py-1" />
            <input value={indexNumber} onChange={(e) => setIndexNumber(e.target.value)} placeholder="Broj indeksa" className="rounded border px-2 py-1" />
            <button type="submit" className="rounded bg-indigo-600 px-3 py-1 text-white">Prijavi studenta</button>
            {error && <p className="w-full text-sm text-red-600">{error}</p>}
        </form>
    );
}
