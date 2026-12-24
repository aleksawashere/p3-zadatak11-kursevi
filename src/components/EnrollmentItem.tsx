type Props = {
    studentName: string;
    indexNumber: string;
};

export default function EnrollmentItem({ studentName, indexNumber }: Props) {
    return <li className="rounded border p-2">{`${studentName} (${indexNumber})`}</li>;
}
