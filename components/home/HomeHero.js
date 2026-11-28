import Image from "next/image";
import Link from "next/link";
import { furnitureImages } from "@/lib/furnitureImages";
import Reveal from "./Reveal";

function SparkleIcon({ className = "" }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.75L14.5 9.5L21.25 12L14.5 14.5L12 21.25L9.5 14.5L2.75 12L9.5 9.5L12 2.75Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M19 2.5V6.5M17 4.5H21M4 17.5V21.5M2 19.5H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function HomeHero() {
  return (
    <section className="hero-section home-hero-premium relative isolate overflow-hidden lg:min-h-[680px]">
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Image
          src={furnitureImages.hero}
          alt="Premium contemporary living room with a beautifully styled sofa"
          fill
          priority
          className="object-cover object-[62%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8f5f0] via-[#f8f5f0]/95 to-transparent" />
        <div className="home-hero-premium__image-badge absolute bottom-12 right-[8%] z-10 flex items-center gap-3 rounded-full border border-white/60 bg-white/75 px-4 py-3 shadow-lg backdrop-blur-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1e5d5] text-[#9c744c]">
            <SparkleIcon />
          </span>
          <span className="pr-2">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9c744c]">Avalon Living</span>
            <span className="mt-0.5 block font-serif text-sm text-[#29241f]">Made for your moments</span>
          </span>
        </div>
      </div>

      <div className="hero-left-wedge hero-left-wedge--home hidden lg:block" aria-hidden="true" />

      <div className="hero-section__mobile-tablet-stack relative z-10 max-lg:flex max-lg:flex-col lg:contents">
        <div className="hero-section__mobile-media relative z-0 h-[min(68vw,24rem)] w-full sm:h-[420px] lg:hidden max-md:order-1 md:max-lg:order-2">
          <Image
            src={furnitureImages.hero}
            alt="Premium contemporary living room with a beautifully styled sofa"
            fill
            priority
            className="object-cover object-[62%_center]"
            sizes="100vw"
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-3 py-2 shadow-md backdrop-blur-md">
            <SparkleIcon className="text-[#9c744c]" />
            <span className="font-serif text-xs text-[#29241f]">Made for your moments</span>
          </div>
        </div>

        <div className="hero-section__copy container-avalon relative z-10 flex min-h-0 items-center py-10 max-md:order-2 sm:py-14 md:max-lg:order-1 lg:min-h-[680px] lg:py-20">
          <div className="max-w-xl lg:w-[45%]">
            <Reveal delay={0} duration={650} threshold={0.05}>
              <span className="home-hero-premium__eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-[#e6d8c7] bg-white/65 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9c744c]">
                <SparkleIcon className="h-4 w-4" />
                New sofa arrivals
              </span>
            </Reveal>
            <Reveal delay={100} duration={750} threshold={0.05}>
              <h1 className="mb-6 max-w-lg font-serif text-[2.75rem] leading-[1.06] tracking-[-0.035em] text-[#24211d] sm:text-6xl lg:text-[4.35rem]">
                Meet your new{" "}
                <span className="home-hero-premium__headline-accent block">
                  favourite sofa.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200} duration={700} threshold={0.05}>
              <p className="mb-8 max-w-md text-[15px] leading-[1.85] text-[#6e665d] md:text-base">
                Introducing the latest sofa collection at Avalon — thoughtfully crafted for relaxed living, beautiful spaces and everyday comfort.
              </p>
            </Reveal>
            <Reveal delay={300} duration={700} threshold={0.05}>
              <div className="mb-9 flex flex-wrap items-center gap-4 lg:mb-12">
                <Link
                  href="/furniture"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#25221e] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,34,30,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9c744c] hover:shadow-lg"
                >
                  Discover New Sofas
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link
                  href="/mattresses"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#494139] transition-colors hover:text-[#9c744c]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8b5] transition-all duration-300 group-hover:border-[#9c744c] group-hover:bg-[#9c744c] group-hover:text-white">
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                      <path d="M0 0v12l10-6L0 0z" />
                    </svg>
                  </span>
                  Explore Mattresses
                </Link>
              </div>
            </Reveal>
            <Reveal delay={380} duration={700} threshold={0.05}>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#e5ddd3] pt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8a8177]">
                <span className="inline-flex items-center gap-2"><SparkleIcon className="h-4 w-4 text-[#b08a60]" /> Thoughtful design</span>
                <span>Everyday comfort</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
