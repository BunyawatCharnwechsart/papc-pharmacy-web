import Image from "next/image";

/** Full-width photo header for /news and /news/[id]. */
export function NewsHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="relative isolate overflow-hidden bg-[#f0eee9] text-white">
      <div className="absolute inset-y-0 right-0 left-[32%] -z-20 [mask-image:linear-gradient(90deg,transparent,black_48%)]">
        <Image
          src="/images/highlight/highlight3.png"
          alt=""
          fill
          sizes="68vw"
          className="object-cover object-[center_66%]"
          preload
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background:linear-gradient(0deg,rgba(21,21,17,.86),rgba(21,21,17,.45)_62%,transparent),linear-gradient(90deg,rgba(21,21,17,.3),transparent_75%)]"
      />
      <div className="mx-auto flex min-h-60 w-full flex-col justify-end px-3 pt-16 pb-8 sm:min-h-[22rem] sm:px-[30px] sm:pb-[5.25rem] min-[1441px]:max-w-[1920px] min-[1441px]:px-20!">
        <h1 className="max-w-4xl text-3xl leading-tight font-bold sm:text-[48px]">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed font-semibold sm:mt-4 sm:text-lg">{subtitle}</p>
      </div>
    </div>
  );
}
