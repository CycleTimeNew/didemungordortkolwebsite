import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { InstagramIcon } from "@/components/icons/instagram";
import { emergencyNote, navigation, site, whatsappGreeting, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest-deep text-cream">
      <div className="shell grid gap-x-10 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <BrandMark className="size-12 text-cream" />
          <p translate="no" className="mt-5 font-display text-[2rem] leading-none">
            {site.name}
          </p>
          <p className="mt-2 text-[0.95rem] text-cream/70">{site.roleLong}</p>
          <p className="mt-6 max-w-[24rem] text-[0.95rem] leading-relaxed text-cream/70">
            {site.address.street}, {site.address.building}
            <br />
            {site.address.district} / {site.address.city}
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
              <Link href="/randevu" className="text-cream/75 transition-colors duration-300 hover:text-cream">
                Randevu Talebi
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-[0.9rem] font-semibold text-cream">İletişim</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li>
              <a href={site.phoneHref} className="text-cream/75 transition-colors duration-300 hover:text-cream">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-cream/75 transition-colors duration-300 hover:text-cream">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/75 transition-colors duration-300 hover:text-cream"
              >
                WhatsApp’tan yazın
              </a>
            </li>
            <li>
              <a
                href={site.instagram.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream/75 transition-colors duration-300 hover:text-cream"
              >
                <InstagramIcon className="size-[1.05rem]" />
                <span>
                  Instagram<span className="sr-only">: @{site.instagram.handle}</span>
                </span>
              </a>
            </li>
          </ul>
          <dl className="mt-6 space-y-1.5 text-[0.9rem] text-cream/70">
            {site.hours.map((entry) => (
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
            © 2026 <span translate="no">{site.name}</span>. Tüm hakları saklıdır.
          </p>
          <p className="md:max-w-[26rem] md:text-center">{emergencyNote}</p>
          <Link href="/kvkk" className="link-quiet hover:text-cream">
            Gizlilik ve KVKK aydınlatma metni
          </Link>
        </div>
      </div>
    </footer>
  );
}
