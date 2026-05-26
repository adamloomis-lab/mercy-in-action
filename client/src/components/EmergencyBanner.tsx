import { X } from "lucide-react";
import { give } from "../lib/config";

export default function EmergencyBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-[#C0392B] text-white h-10 flex items-center">
      <div className="container-x flex items-center justify-center gap-3 text-xs md:text-sm w-full">
        <p className="truncate">
          <span className="font-bold">URGENT:</span>{" "}
          <span className="hidden md:inline">
            Flooding has destroyed the boys' dormitory and campus wall at MCDC in
            Kenya. 40+ boys displaced.
          </span>
          <span className="md:hidden">Flood damage at MCDC — 40+ boys displaced.</span>{" "}
          <a
            href={give.floodRelief}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline whitespace-nowrap"
          >
            DONATE TO FLOOD RELIEF →
          </a>
        </p>
        <button
          onClick={onDismiss}
          aria-label="Dismiss banner"
          className="absolute right-4 hover:opacity-80"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
