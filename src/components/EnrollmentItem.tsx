type Props = {
    // ZAHTEV 8: props studentName i indexNumber
    studentName: string;
    indexNumber: string;
};

export default function EnrollmentItem(props: Props) {
    return (
        <li className="rounded border p-2">
            {/* ZAHTEV 8: ime i broj indeksa u zagradi */}
            {`${props.studentName} (${props.indexNumber})`}
        </li>
    );
}
