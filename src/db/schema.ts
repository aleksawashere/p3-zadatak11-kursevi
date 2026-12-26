import { boolean, integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// nastavnici – postoje u pripremi
export const teachers = pgTable("teachers", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// kursevi – svaki kurs drži jedan nastavnik
export const courses = pgTable("courses", {
    id: uuid().primaryKey().defaultRandom(),
    title: varchar({ length: 200 }).notNull(),
    espb: integer().notNull(),
    active: boolean().default(true).notNull(),
    teacherId: uuid("teacher_id").references(() => teachers.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// enrollments: tabela za zahtev 4
export const enrollments = pgTable("enrollments", {
    id: uuid().primaryKey().defaultRandom(),
    // ZAHTEV 4: kolone courseId, studentName, indexNumber i createdAt
    courseId: uuid("course_id").references(() => courses.id).notNull(),
    studentName: varchar("student_name", { length: 100 }).notNull(),
    indexNumber: varchar("index_number", { length: 20 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
