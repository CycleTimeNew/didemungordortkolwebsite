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
 * describe what it shows in `alt`; `name` is the short title search engines
 * list the picture under.
 */

/*
 * `path` is the stable public address of each file. Search engines are given
 * that address, because the optimised copies the pages show change their
 * names with every build.
 */

/** The Ψ mark on its green tile, as a square picture for search engines. */
export const logoImage = {
  path: "/logo.png",
  name: "Klinik Psikolog Didem Üngör Dörtkol logosu",
  width: 512,
  height: 512,
  alt: "Didem Üngör Dörtkol logosu: yeşil zemin üzerinde Ψ (psi) harfi.",
};

export const portraitImage = {
  src: portrait,
  path: "/images/didem-ungor-dortkol.jpg",
  name: "Klinik Psikolog Didem Üngör Dörtkol portresi",
  alt: "Klinik Psikolog Didem Üngör Dörtkol",
};

export const diplomaImage = {
  src: diplomas,
  path: "/images/klinik-diplomalar.jpg",
  name: "Klinik Psikolog Didem Üngör Dörtkol ve diplomaları",
  alt: "Didem Üngör Dörtkol kliniğinde, duvardaki çerçeveli diplomalarının yanında ayakta duruyor.",
};

export const clinicLeadImage = {
  src: workspace,
  path: "/images/klinik-calisma-alani.jpg",
  name: "Didem Üngör Dörtkol psikoterapi odası ve isimliği",
  alt: "Klinikteki oda: bej bir kanepe, sehpanın üzerinde beyaz çiçekler ve “Didem Üngör Dörtkol, Klinik Psikolog” yazan isimlik.",
};

export const clinicImages = [
  {
    src: beigeSofa,
    path: "/images/klinik-bej-kanepe.jpg",
    name: "Psikoterapi odası: bej kanepe ve çalışma masası",
    alt: "Bej kanepe, duvarda tablo ve pencerenin önünde çalışma masası bulunan oda.",
    position: "50% 60%",
  },
  {
    src: creamSofa,
    path: "/images/klinik-krem-kanepe.jpg",
    name: "Psikoterapi odası: krem kanepe, sehpa ve kitaplık",
    alt: "Krem rengi kanepe, yuvarlak ahşap sehpa, mor koltuklar ve kitaplık bulunan oda.",
    position: "50% 50%",
  },
  {
    src: purpleChairs,
    path: "/images/klinik-mor-koltuklar.jpg",
    name: "Psikoterapi odası: mor koltuklar ve ahşap sehpa",
    alt: "Gri duvarın önünde iki mor koltuk ve üzerinde çiçekler duran yuvarlak ahşap sehpa.",
    position: "50% 55%",
  },
] as const;
