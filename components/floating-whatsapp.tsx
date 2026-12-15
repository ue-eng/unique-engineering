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
      className="group fixed right-6 bottom-6 z-40 hidden items-center gap-3 rounded-full bg-[#25D366] py-3 pr-5 pl-3 font-semibold text-[#073b1c] shadow-xl shadow-black/20 transition hover:-translate-y-0.5 lg:flex"
    >
      <span className="relative flex size-9 items-center justify-center rounded-full bg-white/30">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.5s]" aria-hidden />
        <WhatsAppIcon className="relative size-5" />
      </span>
      <span className="text-sm">Chat with us</span>
    </a>
  );
}
