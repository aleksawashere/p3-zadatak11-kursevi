# Kursevi – prijave studenata

Vežba za P3: Docker 5, Next.js 15, Git 5 · Vreme za izradu: 60 minuta

## Preduslovi

1. `username` je u formatu xyaaaabbbb (x – prvo slovo imena, y – prvo slovo prezimena, aaaa – godina upisa, bbbb – broj indeksa). Primer: **pg20220043**. Gde god u tekstu piše **username**, uneti svoj.
2. Sa udaljenog repozitorijuma klonirati strukturu projekta:

   ```bash
   git clone https://github.com/aleksawashere/p3-zadatak11-kursevi.git
   ```

3. Pre bilo kakve izmene kreirati granu **username-resenje**. Na svom GitHub nalogu kreirati **prazan javni** repozitorijum **kursevi-username**.
4. Potrebne informacije:
   1. Port kontejnera aplikacije: 3000
   2. Port na lokalnoj mašini: 3000
   3. Nastavnici i kursevi već rade. GET /api/courses/[id] vraća jedan kurs. Seed ubacuje 3 kursa.
   4. Tip EnrollmentDto je u `src/shared/types.ts`.
5. **NAPOMENE:** Ako aplikacija nije pokrenuta u trenutku provere, zahtevi 4–8 nose 0 poena.
6. **Uspešno urađen zadatak će imati: 1 imidž, 2 kontejnera, 1 imenovani volumen i 1 mrežu**
7. **Nakon završenog zadatka:**
   1. Pokrenuti skriptu checkit-kursevi.sh komandom

      ```bash
      chmod +x checkit-kursevi.sh
      sudo ./checkit-kursevi.sh username
      ```

   2. Primer: **sudo ./checkit-kursevi.sh pg20220043**

## Zahtevi

### Docker (5 poena)

**Zahtev 1** (1 p.) Dopuniti **Dockerfile**: prvo paketi (package.json i package-lock.json), pa ostatak projekta. Dokumentovati port. Za pokretanje koristiti **npm run dev** (oblik niza). Kreirati **imidž** čiji je naziv u formatu **username-web**.

**Zahtev 2** (3 p.) Kreirati **compose.yaml**. Naziv aplikacije je **username-kursevi**, a servisi su web i database.

1. Servis **web**:
   1. imidž **username-web** kreiran u zahtevu 1 (**bez build**), kontejner **username-app**
   2. env fajl `./env/web.env`, port iz preduslova
   3. volumeni: projekat na `/app`, i posebno `/app/node_modules` i `/app/.next`
   4. pokreće se tek kada je baza **zdrava**
2. Servis **database**:
   1. imidž **postgres:17**, kontejner **username-baza**, env fajl `./env/database.env`
   2. volumen username-pgdata:/var/lib/postgresql/data
   3. provera: pg_isready -U student -d kursevi
3. Oba servisa su na mreži čiji je naziv eksplicitno definisan u formatu **username-mreza**.
4. U `env/web.env` (DATABASE_URL) za host postaviti ime kontejnera baze.

**Zahtev 3** (1 p.) Pokrenuti aplikaciju Docker Compose-om u **detached** modu. U kontejneru web izvršiti npm skripte **db:migrate** i **db:seed**.

### Next.js (15 poena)

**Zahtev 4** (3 p.) U `src/db/schema.ts` kreirati tabelu **enrollments**, pa generisati i primeniti migraciju.

| Polje | Kolona | Tip i pravila |
|---|---|---|
| id | id | uuid, primarni ključ, generiše se automatski |
| courseId | course_id | uuid, obavezno, spoljni ključ ka courses |
| studentName | student_name | tekst do 100 znakova, obavezno |
| indexNumber | index_number | tekst do 20 znakova, obavezno |
| createdAt | created_at | datum i vreme, podrazumevano trenutno vreme |

**Zahtev 5** (3 p.) Kreirati **GET /api/courses/[id]/enrollments** (`src/app/api/courses/[id]/enrollments/route.ts`).

1. Vraća prijave za taj kurs, sortirane po imenu studenta, sa poljima id, studentName i indexNumber.
2. Kurs ne postoji: **404** i { error: "Kurs ne postoji" }.

**Zahtev 6** (3 p.) U istom fajlu kreirati **POST**, koji prima studentName i indexNumber. Provere idu ovim redom:

1. ime ili broj indeksa je prazan: **400** i poruka u polju error
2. kurs ne postoji: **404** i { error: "Kurs ne postoji" }
3. student sa tim brojem indeksa je već prijavljen na taj kurs: **409** i { error: "Student je već prijavljen" }
4. inače upis: **201** i nova prijava

**Zahtev 7** (3 p.) Kreirati stranicu **/kursevi/[id]** (`src/app/kursevi/[id]/page.tsx`).

1. Kurs i prijave učitava sa ruta (adresa u API_URL, bez keširanja).
2. Prikazuje naslov kursa, ime nastavnika, **Prijavljeno: 3** (broj prijava) i listu. Bez prijava: **Nema prijavljenih.**
3. Ako kurs ne postoji: **Kurs nije pronađen.**

**Zahtev 8** (3 p.) Kreirati komponente u `src/components`:

1. **EnrollmentItem** (studentName, indexNumber): prikazuje ime i indeks. Primer: Ana Anić (2024/0001). Stranica njome prikazuje svaku prijavu.
2. **EnrollmentForm** (courseId): klijentska forma sa dva polja i dugmetom **Prijavi studenta**. Šalje POST. Neuspeh: prikazuje error. Uspeh: prazni polja i poziva router.refresh(). Stranica je prikazuje ispod liste.

### Git (5 poena)

**Zahtev 9** (2 p.) Sav rad sačuvati na grani **username-resenje**, u **najmanje 3 commit-a**.

**Zahtev 10** (3 p.) Remote **origin** podesiti na svoj repozitorijum kursevi-username i uraditi **push** grane. Poslednji commit mora biti isti lokalno i na GitHub-u.

