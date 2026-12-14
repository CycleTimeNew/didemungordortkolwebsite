import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { buttonClasses } from "@/components/ui/button";
import { contactLabel } from "@/lib/site";
import { cn } from "@/lib/utils";

type Variant = NonNullable<NonNullable<Parameters<typeof buttonClasses>[0]>["variant"]>;
type Size = NonNullable<NonNullable<Parameters<typeof buttonClasses>[0]>["size"]>;

const iconColour: Record<Variant, string> = {
  primary: "text-[#25d366]",
  outline: "text-forest",
  light: "",
  outlineLight: "",
};

export type WhatsAppLinkProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
};

/**
 * The site's one call to action. The words say what it is for, the icon says
 * where it goes: a WhatsApp chat with the first message already written.
 *
 * This is the button itself and needs the chat link handed to it, so it also
 * works inside interactive (client) parts of the page. Everywhere else use
 * `WhatsAppButton`, which looks the link up.
 */
export function WhatsAppLink({ href, variant = "primary", size = "lg", className, onClick }: WhatsAppLinkProps & { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={buttonClasses({ variant, size, className })}>
      <WhatsAppIcon className={cn(size === "sm" ? "size-[1.125rem]" : "size-5", iconColour[variant])} />
      {contactLabel}
      <span className="sr-only"> (WhatsApp’ta açılır)</span>
    </a>
  );
}
