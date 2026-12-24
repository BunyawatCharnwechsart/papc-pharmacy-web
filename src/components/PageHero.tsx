import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle: string;
  image?: string;
  /** Tailwind classes that place the photo inside the band */
  imageClass?: string;
}

/** Full-width photo header (/news, /news/[id], /contact), like the page header of web.pharmacycouncil.org. */
export function PageHero({
  title,
  subtitle,
  image = "/images/highlight/highlight3.png",
  imageClass = "object-[center_53%]",
}: PageHeroProps) {
  return (
    <div className="relative isolate flex min-h-[250px] items-end overflow-hidden bg-[#737300] min-[769px]:min-h-[350px]">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className={`-z-20 object-cover ${imageClass}`}
        preload
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-[#1e2814]/50 via-40% to-transparent to-85%"
      />
      <div className="mx-auto w-full px-3 pt-16 pb-5 text-white min-[641px]:px-[30px] min-[641px]:pb-12 min-[769px]:pb-[4.5rem] min-[1441px]:max-w-[1920px] min-[1441px]:px-20">
        <h1 className="max-w-5xl text-[clamp(1.85rem,5vw,3.5rem)] leading-[1.15] font-semibold">{title}</h1>
        <p className="mt-1 text-[clamp(0.8rem,2vw,1.25rem)] font-medium min-[481px]:mt-2">{subtitle}</p>
      </div>
    </div>
  );
}
