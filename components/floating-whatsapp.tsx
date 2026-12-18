import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Always-visible WhatsApp button on larger screens (phones use the bottom action bar). */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-6 bottom-6 z-40 hidden items-center gap-3 rounded-full bg-ink py-2.5 pr-5 pl-2.5 font-semibold text-white shadow-xl shadow-ink/25 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-600 lg:flex"
    >
      <span className="relative flex size-9 items-center justify-center rounded-full bg-white/10">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/20 [animation-duration:2.5s]" aria-hidden />
        <WhatsAppIcon className="relative size-5" />
      </span>
      <span className="text-sm">Chat with us</span>
    </a>
  );
}
