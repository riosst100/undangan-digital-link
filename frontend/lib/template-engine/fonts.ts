import { Cormorant_Garamond, Cormorant_Upright, EB_Garamond, Elsie, Elsie_Swash_Caps, Inria_Serif, Inter, Marcellus, Pinyon_Script, Playfair_Display, Poppins } from "next/font/google";

// Every font a theme may use (see FONTS in types/template.ts); `preload: false` = only downloaded when a
// page uses them. The site itself uses Plus Jakarta Sans (root layout).
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const elsie = Elsie({ subsets: ["latin"], weight: ["400", "900"], display: "swap", preload: false });
const elsieSwash = Elsie_Swash_Caps({ subsets: ["latin"], weight: ["400", "900"], display: "swap", preload: false });
const cormorantUpright = Cormorant_Upright({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const inria = Inria_Serif({ subsets: ["latin"], weight: ["300", "400", "700"], display: "swap", preload: false });

const FAMILIES: Record<string, string> = {
  "Playfair Display": `${playfair.style.fontFamily}, serif`,
  Inter: `${inter.style.fontFamily}, sans-serif`,
  "Cormorant Garamond": `${cormorant.style.fontFamily}, serif`,
  Poppins: `${poppins.style.fontFamily}, sans-serif`,
  "EB Garamond": `${garamond.style.fontFamily}, serif`,
  Marcellus: `${marcellus.style.fontFamily}, serif`,
  Elsie: `${elsie.style.fontFamily}, serif`,
  "Elsie Swash Caps": `${elsieSwash.style.fontFamily}, serif`,
  "Inria Serif": `${inria.style.fontFamily}, serif`,
  "Cormorant Upright": `${cormorantUpright.style.fontFamily}, serif`,
  "Pinyon Script": `${pinyon.style.fontFamily}, cursive`,
};

export const fontFamily = (name: string): string => FAMILIES[name] ?? name;
