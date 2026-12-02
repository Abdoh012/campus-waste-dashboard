// Static greeting on purpose: the legacy dashboard hardcodes "Good evening".
export function TopbarGreeting({ fullName }: { fullName: string }) {
  return (
    <div className="greeting">
      <span>Good evening</span>
      <strong>{fullName}</strong>
    </div>
  );
}
