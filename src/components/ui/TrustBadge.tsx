import { ShieldCheck } from "lucide-react";

type Props = {
  label: string;
  detail?: string;
};

export function TrustBadge({ label, detail }: Props) {
  return (
    <div className="hero-badge">
      <ShieldCheck className="h-3.5 w-3.5 text-emeraldSoft-300" />
      <span>{label}</span>
      {detail ? <span className="sr-only">{detail}</span> : null}
    </div>
  );
}
