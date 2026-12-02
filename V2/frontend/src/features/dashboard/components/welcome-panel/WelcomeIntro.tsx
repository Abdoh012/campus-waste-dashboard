import { StudentMetaList } from "./StudentMetaList";

export function WelcomeIntro({
  fullName,
  academicNumber,
  programName,
}: {
  fullName: string;
  academicNumber: string;
  programName: string;
}) {
  return (
    <div className="welcome-main">
      <span className="eyebrow">GREEN CAMPUS · STUDENT DASHBOARD</span>
      <h1>Welcome to Green Campus</h1>
      <h2>{fullName}</h2>
      <p className="welcome-copy">
        Small actions, greener campus. Track your contribution and make every point count.
      </p>

      <StudentMetaList academicNumber={academicNumber} programName={programName} />

      <div className="quick-actions">
        <a className="primary-action" href="#">
          {"♻ \u00A0 Start recycling"}
        </a>
        <a className="secondary-action" href="#">
          {"▤ \u00A0 Explore Green Library"}
        </a>
      </div>
    </div>
  );
}
