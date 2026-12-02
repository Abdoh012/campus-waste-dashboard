export function StudentMetaList({
  academicNumber,
  programName,
}: {
  academicNumber: string;
  programName: string;
}) {
  return (
    <div className="student-meta">
      <div>
        <span>Academic ID</span>
        <strong>{academicNumber}</strong>
      </div>
      <div>
        <span>Program</span>
        <strong>{programName}</strong>
      </div>
    </div>
  );
}
