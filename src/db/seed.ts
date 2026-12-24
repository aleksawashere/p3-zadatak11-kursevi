import { db } from "./index";
import { courses, teachers } from "./schema";

const TEACHER_IDS = {
    PETROVIC: "00000000-0000-0000-0000-000000000f01",
    JOVANOVIC: "00000000-0000-0000-0000-000000000f02",
    ILIC: "00000000-0000-0000-0000-000000000f03",
} as const;

await db.insert(teachers).values([
    { id: TEACHER_IDS.PETROVIC, name: "dr Ana Petrović" },
    { id: TEACHER_IDS.JOVANOVIC, name: "dr Marko Jovanović" },
    { id: TEACHER_IDS.ILIC, name: "dr Jelena Ilić" },
]).onConflictDoNothing();

await db.insert(courses).values([
    { id: "00000000-0000-0000-0000-000000000b01", title: "Internet tehnologije", espb: 6, teacherId: TEACHER_IDS.PETROVIC },
    { id: "00000000-0000-0000-0000-000000000b02", title: "Baze podataka", espb: 6, teacherId: TEACHER_IDS.JOVANOVIC },
    { id: "00000000-0000-0000-0000-000000000b03", title: "Softverski proces", espb: 5, teacherId: TEACHER_IDS.ILIC },
]).onConflictDoNothing();

process.exit(0);
