import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { InstagramIcon } from "@/components/icons/instagram";
import { getContent } from "@/lib/content";
import { copyrightYear, emergencyNote, navigation, site } from "@/lib/site";

export async function SiteFooter() {
  const { contact, hours, version } = await getContent();
  return (
    // The attribute says which saved version of the panel texts this page was built from.
    <footer className="on-dark bg-forest-deep text-cream" data-content-version={version ?? "default"}>
      <div className="shell grid gap-x-10 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <BrandMark className="size-12 text-cream" />
          <p translate="no" className="mt-5 font-display text-[2rem] leading-none">
            {site.name}
          </p>
          <p className="mt-2 text-[0.95rem] text-cream/70">{site.roleLong}</p>
          <p className="mt-6 max-w-[24rem] text-[0.95rem] leading-relaxed text-cream/70">
            {contact.address.street}, {contact.address.building}
            <br />
            {contact.address.district} / {contact.address.city}
          </p>
        </div>

        <nav aria-label="Alt menü" className="md:col-span-3">
          <h2 className="font-sans text-[0.9rem] font-semibold text-cream">Sayfalar</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/75 transition-colors duration-300 hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/uskudar-psikolog" className="text-cream/75 transition-colors duration-300 hover:text-cream">
                Üsküdar Psikolog
              </Link>
            </li>
            <li>
              <Link href="/randevu" className="text-cream/75 transition-colors duration-300 hover:text-cream">
                Randevu Talebi
              </Link>
            </li>
            <li>
              <Link href="/sozluk" className="text-cream/75 transition-colors duration-300 hover:text-cream">
                Psikoloji Sözlüğü
              </Link>
            </li>
            <li>
              <Link href="/video" className="text-cream/75 transition-colors duration-300 hover:text-cream">
                Videolar
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-[0.9rem] font-semibold text-cream">İletişim</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li>
              <a href={contact.phoneHref} className="text-cream/75 transition-colors duration-300 hover:text-cream">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.mailHref} className="break-all text-cream/75 transition-colors duration-300 hover:text-cream">
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/75 transition-colors duration-300 hover:text-cream"
              >
                WhatsApp’tan yazın
              </a>
            </li>
            <li>
              <a
                href={contact.instagram.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream/75 transition-colors duration-300 hover:text-cream"
              >
                <InstagramIcon className="size-[1.05rem]" />
                <span>
                  Instagram<span className="sr-only">: @{contact.instagram.handle}</span>
                </span>
              </a>
            </li>
          </ul>
          <dl className="mt-6 space-y-1.5 text-[0.9rem] text-cream/70">
            {hours.rows.map((entry) => (
              <div key={entry.days} className="flex justify-between gap-6 tabular-nums">
                <dt>{entry.days}</dt>
                <dd>{entry.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="shell flex flex-col gap-3 pb-24 pt-6 text-[0.85rem] text-cream/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {copyrightYear} <span translate="no">{site.name}</span>. Tüm hakları saklıdır.
          </p>
          <p className="md:max-w-[26rem] md:text-center">{emergencyNote}</p>
          <div className="flex flex-col gap-1.5 md:items-end">
            <Link href="/kvkk" className="link-quiet hover:text-cream">
              Gizlilik ve KVKK aydınlatma metni
            </Link>
            <Link href="/gorsel-kullanim" className="link-quiet hover:text-cream">
              Görsel kullanım hakları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
