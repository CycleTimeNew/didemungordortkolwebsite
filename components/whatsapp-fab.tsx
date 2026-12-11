import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { whatsappLink } from "@/lib/site";

export const whatsappGreeting = "Merhaba, randevu talebinde bulunmak istiyorum.";
/** First message for the button on the opening screen, which serves questions and appointment requests alike. */
export const whatsappQuestion = "Merhaba, görüşmeler hakkında bilgi almak istiyorum.";

/**
 * Shortcut to a WhatsApp chat, with the first message already written. It stays
 * on screen everywhere except while a `FabGate` block is in view (see globals.css).
 */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp’tan yazın"
      className="fab on-dark fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-[max(1.1rem,env(safe-area-inset-right))] z-30 inline-flex h-14 items-center gap-2.5 rounded-full bg-forest-deep pl-4 pr-5 text-[0.95rem] font-medium text-cream shadow-[0_14px_34px_-12px_rgba(41,43,41,0.6)] ring-1 ring-cream/20 hover:bg-forest"
    >
      <WhatsAppIcon className="size-7 text-[#25d366]" />
      <span className="sm:hidden">WhatsApp</span>
      <span className="hidden sm:inline">WhatsApp’tan yazın</span>
    </a>
  );
}
