import Image from "next/image";
import { withSiteBasePath } from "@/lib/site-paths.mjs";

export function BrandLogo({ preload }: { preload: boolean }) {
  return (
    <span className="block w-36 sm:w-48">
      <Image src={withSiteBasePath("/brand/pro-concursos-logo-transparent.png")} alt="PRO Concursos"
        width={1921} height={819} sizes="(min-width: 640px) 192px, 144px" fetchPriority={preload ? "high" : "auto"} className="pro-logo__light h-auto w-full" />
      <Image src={withSiteBasePath("/brand/pro-concursos-logo-dark.png")} alt="PRO Concursos"
        width={1200} height={350} sizes="(min-width: 640px) 192px, 144px" fetchPriority={preload ? "high" : "auto"} className="pro-logo__dark h-auto w-full" />
    </span>
  );
}
