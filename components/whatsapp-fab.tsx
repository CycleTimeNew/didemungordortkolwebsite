import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { getContent } from "@/lib/content";
import { contactLabel } from "@/lib/site";

/**
 * Shortcut to the same WhatsApp chat as `WhatsAppButton`; on a phone the label is shortened. It stays
 * on screen everywhere except while a `FabGate` block is in view (see globals.css).
 */
export async function WhatsAppFab() {
  const { contact } = await getContent();
  return (
    <a
      href={contact.whatsappChatHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp’tan randevu ve bilgi talebi"
      className="fab on-dark fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-[max(1.1rem,env(safe-area-inset-right))] z-30 inline-flex h-14 items-center gap-2.5 rounded-full bg-forest-deep pl-4 pr-5 text-[0.95rem] font-medium text-cream shadow-[0_14px_34px_-12px_rgba(41,43,41,0.6)] ring-1 ring-cream/20 hover:bg-forest"
    >
      <WhatsAppIcon className="size-7 text-[#25d366]" />
      <span className="sm:hidden">Randevu</span>
      <span className="hidden sm:inline">{contactLabel}</span>
    </a>
  );
}
