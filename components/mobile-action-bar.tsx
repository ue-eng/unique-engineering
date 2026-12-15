import { Mail, Phone } from "lucide-react";
import { mailtoQuote, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Thumb-reach contact bar, shown on phones and tablets only. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold";
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <nav
        aria-label="Quick contact"
        className="flex overflow-hidden rounded-2xl border border-white/10 bg-brand-950/95 text-white shadow-2xl shadow-brand-950/40 backdrop-blur-lg"
      >
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${item} bg-[#25D366] text-[#073b1c]`}>
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <a href={`tel:${site.phoneE164}`} className={item}>
          <Phone className="size-5 text-lime-400" aria-hidden />
          Call
        </a>
        <a href={mailtoQuote} className={item}>
          <Mail className="size-5 text-lime-400" aria-hidden />
          Email drawing
        </a>
      </nav>
    </div>
  );
}
