import { HeaderBar } from "@/components/header-bar";
import { getContent } from "@/lib/content";

/**
 * The header with the current contact details. The bar itself is interactive
 * (it runs in the browser), so it is handed only the few details it shows.
 */
export async function SiteHeader() {
  const { contact } = await getContent();
  return (
    <HeaderBar
      contact={{
        whatsappChatHref: contact.whatsappChatHref,
        phoneDisplay: contact.phoneDisplay,
        phoneHref: contact.phoneHref,
        district: contact.address.district,
        city: contact.address.city,
      }}
    />
  );
}
