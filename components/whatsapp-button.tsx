import { WhatsAppLink, type WhatsAppLinkProps } from "@/components/whatsapp-link";
import { getContent } from "@/lib/content";

/** The contact button, opening a chat with the practice's current WhatsApp number. */
export async function WhatsAppButton(props: Omit<WhatsAppLinkProps, "onClick">) {
  const { contact } = await getContent();
  return <WhatsAppLink href={contact.whatsappChatHref} {...props} />;
}
