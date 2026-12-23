import Image from "next/image";
import logo from "@/public/logo.png";
import logoStacked from "@/public/logo-stacked.png";

/**
 * Logo merek; atur ukurannya lewat className (mis. "h-10 w-auto").
 * `stacked` = ikon UD di atas tulisan (untuk area lebar seperti footer);
 * default = versi mendatar untuk header.
 */
export function Logo({
  className = "h-10 w-auto",
  eager = false,
  stacked = false,
}: {
  className?: string;
  eager?: boolean;
  stacked?: boolean;
}) {
  return (
    <Image
      src={stacked ? logoStacked : logo}
      alt="undangan-digital.link"
      sizes="320px"
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
