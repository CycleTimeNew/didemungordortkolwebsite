import { AppleIcon, GoogleMapsIcon } from "@/components/icons/maps";
import { buttonClasses } from "@/components/ui/button";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Two shortcuts that open directions to the practice in the visitor's map
 * app, starting from where they are.
 */
export async function DirectionsLinks({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const { directions } = (await getContent()).contact.map;
  const apps = [
    { name: "Google Maps", href: directions.google, icon: GoogleMapsIcon },
    { name: "Apple Maps", href: directions.apple, icon: AppleIcon },
  ];

  return (
    <div className={className}>
      <p className="text-[0.9rem] font-semibold text-forest">Yol tarifi alın</p>
      <ul className="mt-3 flex flex-wrap gap-2.5">
        {apps.map(({ name, href, icon: Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline", size, className: cn(size === "sm" && "px-4") })}
            >
              <Icon className="size-[1.05rem] shrink-0 text-forest" />
              <span translate="no">{name}</span>
              <span className="sr-only">{" "}ile yol tarifi alın</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
