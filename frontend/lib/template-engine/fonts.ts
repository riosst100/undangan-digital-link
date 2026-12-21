import { Cormorant_Garamond, EB_Garamond, Marcellus, Poppins } from "next/font/google";

// Playfair Display and Inter are loaded by the root layout. These are the other fonts a theme may
// use (see FONTS in types/template.ts); `preload: false` = only downloaded when a page uses them.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

const FAMILIES: Record<string, string> = {
  "Playfair Display": '"Playfair Display", serif',
  Inter: '"Inter", sans-serif',
  "Cormorant Garamond": `${cormorant.style.fontFamily}, serif`,
  Poppins: `${poppins.style.fontFamily}, sans-serif`,
  "EB Garamond": `${garamond.style.fontFamily}, serif`,
  Marcellus: `${marcellus.style.fontFamily}, serif`,
};

export const fontFamily = (name: string): string => FAMILIES[name] ?? name;
