import portrait from "@/public/images/didem-ungor-dortkol.jpg";
import beigeSofa from "@/public/images/klinik-bej-kanepe.jpg";
import workspace from "@/public/images/klinik-calisma-alani.jpg";
import diplomas from "@/public/images/klinik-diplomalar.jpg";
import creamSofa from "@/public/images/klinik-krem-kanepe.jpg";
import purpleChairs from "@/public/images/klinik-mor-koltuklar.jpg";

/**
 * Every photograph on the site. They are Didem Üngör Dörtkol's own pictures,
 * taken from her Instagram account (@klinikpsikologdidemungor) and cropped out
 * of the cards they were posted in; nothing here is generated or stock.
 *
 * To replace one, put the new file in public/images, import it here and
 * describe what it shows in `alt`.
 */

/** Stable address of the portrait, for search engines. */
export const portraitPath = "/images/didem-ungor-dortkol.jpg";
/** Stable address of the main photograph of the practice, for search engines. */
export const clinicPath = "/images/klinik-calisma-alani.jpg";

export const portraitImage = {
  src: portrait,
  alt: "Klinik Psikolog Didem Üngör Dörtkol",
};

export const diplomaImage = {
  src: diplomas,
  alt: "Didem Üngör Dörtkol kliniğinde, duvardaki çerçeveli diplomalarının yanında ayakta duruyor.",
};

export const clinicLeadImage = {
  src: workspace,
  alt: "Klinikteki oda: bej bir kanepe, sehpanın üzerinde beyaz çiçekler ve “Didem Üngör Dörtkol, Klinik Psikolog” yazan isimlik.",
};

export const clinicImages = [
  {
    src: beigeSofa,
    alt: "Bej kanepe, duvarda tablo ve pencerenin önünde çalışma masası bulunan oda.",
    position: "50% 60%",
  },
  {
    src: creamSofa,
    alt: "Krem rengi kanepe, yuvarlak ahşap sehpa, mor koltuklar ve kitaplık bulunan oda.",
    position: "50% 50%",
  },
  {
    src: purpleChairs,
    alt: "Gri duvarın önünde iki mor koltuk ve üzerinde çiçekler duran yuvarlak ahşap sehpa.",
    position: "50% 55%",
  },
] as const;
