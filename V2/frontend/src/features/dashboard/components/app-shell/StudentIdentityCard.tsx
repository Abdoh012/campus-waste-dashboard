import { getInitial } from "@/shared/utils/format";

export function StudentIdentityCard({
  fullName,
  academicNumber,
  programName,
}: {
  fullName: string;
  academicNumber: string;
  programName: string;
}) {
  return (
    <div className="student-card">
      <div className="avatar">{getInitial(fullName)}</div>
      <div className="student-info">
        <strong>{fullName}</strong>
        <span>Student · {academicNumber}</span>
        <small>{programName}</small>
      </div>
    </div>
  );
}
