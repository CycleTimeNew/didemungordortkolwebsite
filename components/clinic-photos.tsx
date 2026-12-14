import Image from "next/image";
import Link from "next/link";
import { ArchImage } from "@/components/motion/arch-image";
import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { clinicImages, clinicLeadImage } from "@/lib/media";
import { getContent } from "@/lib/content";

/**
 * Photographs of the practice. On a phone the three smaller pictures sit in a
 * row that is swiped sideways; from tablet width up they stand next to each other.
 */
export async function ClinicPhotos() {
  const { address } = (await getContent()).contact;
  return (
    <section className="section-y relative overflow-hidden bg-sand-soft" aria-labelledby="klinik-baslik">
      <div className="shell">
        <div className="grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="klinik-baslik" className="display-lg">
              Klinik
            </h2>
            <p className="lead mt-6 max-w-[30rem]">
              Her köşesini özenle hazırladığım bu alan benim için yalnızca bir ofis değil; danışanlarımla güvenli, sakin ve yargısız bir
              ortamda yan yana geldiğimiz bir yer.
            </p>
            <p className="mt-8 max-w-[30rem] border-t border-ink/12 pt-5 text-[0.95rem] text-ink-soft">
              {address.street}, {address.district} / {address.city}
            </p>
            <Link href="/iletisim" className="link-quiet mt-4 inline-block py-2 font-medium">
              Adres ve yol tarifi
            </Link>
          </Reveal>

          <div className="px-7 sm:px-0 lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-[24rem] lg:max-w-none">
              <Drift className="absolute -right-[12%] -top-[6%] aspect-square w-[52%] rounded-full bg-sand" y={50} scale={1.12} />
              <ArchImage image={clinicLeadImage.src} alt={clinicLeadImage.alt} sizes="(min-width: 1024px) 36vw, (min-width: 640px) 24rem, 82vw" />
            </div>
          </div>
        </div>

        <div
          role="region"
          aria-label="Klinikten fotoğraflar"
          tabIndex={0}
          className="-mx-[1.375rem] mt-[clamp(3rem,7vw,5.5rem)] snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          <Stagger as="ul" gap={0.16} className="flex w-max gap-4 px-[1.375rem] sm:grid sm:w-auto sm:grid-cols-3 sm:gap-6 sm:px-0">
            {clinicImages.map((photo) => (
              <StaggerItem as="li" key={photo.src.src} className="w-[78vw] max-w-[21rem] shrink-0 snap-center sm:w-auto sm:max-w-none">
                <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-sand">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1280px) 22rem, (min-width: 640px) 30vw, 78vw"
                    className="object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
