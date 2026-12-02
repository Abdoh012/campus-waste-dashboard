import { FOOTER } from "../constants";

export function PageFooter() {
  return (
    <footer className="page-footer">
      {FOOTER.university} <span>{FOOTER.tagline}</span>
    </footer>
  );
}
