import Image from "next/image";
import logo from "@/public/logo.png";

/** Logo merek; atur ukurannya lewat className (mis. "h-10 w-auto"). */
export function Logo({ className = "h-10 w-auto", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src={logo}
      alt="undangan-digital.link by Inovasi Online"
      sizes="320px"
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
