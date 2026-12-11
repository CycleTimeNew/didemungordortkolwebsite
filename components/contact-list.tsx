import { Mail, Phone } from "lucide-react";
import type { ComponentType } from "react";
import { InstagramIcon } from "@/components/icons/instagram";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { site, whatsappGreeting, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Row = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  /** Opens in a new tab. */
  external: boolean;
  /** Extra `rel` value, e.g. "me" for a profile that belongs to the same person. */
  rel?: string;
};

function Rows({ items, className }: { items: Row[]; className?: string }) {
  return (
    <ul className={cn("border-t border-ink/12", className)}>
      {items.map(({ icon: Icon, label, value, href, external, rel }) => (
        <li key={label} className="border-b border-ink/12">
          <a
            href={href}
            {...(external ? { target: "_blank", rel: cn(rel, "noopener noreferrer") } : {})}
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

/** The three direct ways to reach the practice, as large tappable rows. */
export function ContactList({ className }: { className?: string }) {
  return (
    <Rows
      className={className}
      items={[
        { icon: WhatsAppIcon, label: "WhatsApp", value: "Mesaj yazın", href: whatsappLink(whatsappGreeting), external: true },
        { icon: Phone, label: "Telefon", value: site.phoneDisplay, href: site.phoneHref, external: false },
        { icon: Mail, label: "E-posta", value: site.email, href: `mailto:${site.email}`, external: false },
      ]}
    />
  );
}

/** Social media profiles, in the same rows. They are for following, not for asking for an appointment. */
export function SocialList({ className }: { className?: string }) {
  return (
    <Rows
      className={className}
      items={[
        { icon: InstagramIcon, label: "Instagram", value: `@${site.instagram.handle}`, href: site.instagram.href, external: true, rel: "me" },
      ]}
    />
  );
}
