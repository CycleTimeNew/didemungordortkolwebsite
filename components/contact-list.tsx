import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { whatsappGreeting } from "@/components/whatsapp-fab";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The three direct ways to reach the practice, as large tappable rows. */
export function ContactList({ className }: { className?: string }) {
  const items = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "Mesaj yazın",
      href: whatsappLink(whatsappGreeting),
      external: true,
    },
    { icon: Phone, label: "Telefon", value: site.phoneDisplay, href: site.phoneHref, external: false },
    { icon: Mail, label: "E-posta", value: site.email, href: `mailto:${site.email}`, external: false },
  ];

  return (
    <ul className={cn("border-t border-ink/12", className)}>
      {items.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label} className="border-b border-ink/12">
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-[4.5rem] items-center gap-5 py-4 transition-colors duration-300 hover:text-forest"
          >
            <Icon aria-hidden="true" className="size-5 shrink-0 text-sage transition-colors duration-300 group-hover:text-forest" />
            <span className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-6">
              <span className="w-24 shrink-0 text-[0.9rem] text-ink-soft">{label}</span>
              <span className="break-all font-display text-[1.45rem] leading-tight">{value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
