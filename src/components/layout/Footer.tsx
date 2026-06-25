import { Mail, MapPin, Phone } from "lucide-react";
import { hospitalData } from "../../data/hospitalData";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 py-10 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-bold text-trustBlue-900">{hospitalData.name}</p>
          <p className="mt-2 text-sm text-slate-600">{hospitalData.legalStatus}</p>
          <p className="mt-1 text-sm text-slate-600">{hospitalData.milestone}</p>
        </div>
        <p className="inline-flex items-start gap-2 text-sm text-slate-700">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emeraldSoft-600" />
          <a href={`tel:${hospitalData.phone.replace(/\s/g, "")}`} className="hover:text-trustBlue-700">
            {hospitalData.phone}
          </a>
        </p>
        <p className="inline-flex items-start gap-2 text-sm text-slate-700">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emeraldSoft-600" />
          <a href={`mailto:${hospitalData.email}`} className="hover:text-trustBlue-700">
            {hospitalData.email}
          </a>
        </p>
        <p className="inline-flex items-start gap-2 text-sm text-slate-700">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emeraldSoft-600" />
          <span>
            {hospitalData.address}
            <br />
            {hospitalData.landmark}
          </span>
        </p>
      </div>
      <p className="mx-auto mt-8 max-w-7xl px-4 text-center text-xs text-slate-500 lg:px-8">
        © {new Date().getFullYear()} {hospitalData.name}. All Rights Reserved.
      </p>
    </footer>
  );
}
