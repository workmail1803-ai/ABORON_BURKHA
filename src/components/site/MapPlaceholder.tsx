import { MapPin } from "lucide-react";
import { STORE } from "@/lib/constants";

// Stylised, dependency-free map placeholder (no external tiles / API keys).
export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ring-1 ring-sand ${className ?? ""}`}>
      <svg viewBox="0 0 600 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="320" fill="#EDE4D6" />
        {/* "blocks" */}
        <g fill="#E2D6C0">
          <rect x="40" y="30" width="120" height="80" rx="6" />
          <rect x="190" y="20" width="140" height="60" rx="6" />
          <rect x="360" y="40" width="110" height="90" rx="6" />
          <rect x="60" y="150" width="150" height="100" rx="6" />
          <rect x="250" y="160" width="120" height="120" rx="6" />
          <rect x="410" y="170" width="140" height="90" rx="6" />
        </g>
        {/* roads */}
        <g stroke="#F7F2EA" strokeWidth="10" fill="none">
          <path d="M0 130 H600" />
          <path d="M180 0 V320" />
          <path d="M390 0 V320" />
        </g>
        <g stroke="#C9A24B" strokeWidth="2" strokeDasharray="6 8" fill="none" opacity="0.6">
          <path d="M0 130 H600" />
        </g>
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <span className="relative grid h-10 w-10 place-items-center rounded-full bg-maroon text-ivory shadow-lift">
          <MapPin className="h-5 w-5" />
          <span className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-maroon" />
        </span>
      </div>
      <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-charcoal shadow-soft">
        {STORE.address}
      </div>
      <span className="absolute right-3 top-3 badge bg-white/90 text-charcoal/60">
        Map placeholder
      </span>
    </div>
  );
}
