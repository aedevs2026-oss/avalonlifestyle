"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { furnitureImages } from "@/lib/furnitureImages";

const slides = [
  {
    eyebrow: "Sofas & Mattresses at Avalon",
    title: "Sofas to gather.",
    highlight: "Mattresses to unwind.",
    description: "Explore Avalon’s sofa collection for beautiful, welcoming living spaces and our mattress collection for deeply restful nights — thoughtful comfort for every part of your home.",
    image: furnitureImages.hero,
    alt: "A calm, premium Avalon bedroom and living space",
    primary: "Explore Sofas",
    href: "/furniture",
    secondary: "Discover Mattresses",
    secondaryHref: "/mattresses",
    imageLabel: "Sofas • Mattresses • Better living",
  },
  {
    eyebrow: "Just introduced at Avalon",
    title: "Meet the new",
    highlight: "Avalon sofa collection.",
    description: "Fresh silhouettes, inviting textures and thoughtful details. Find the sofa that makes your living room feel unmistakably yours.",
    image: furnitureImages.featured.sofas,
    alt: "Newly introduced sofa collection at Avalon",
    primary: "Discover New Sofas",
    href: "/furniture",
    secondary: "Explore the Collection",
    secondaryHref: "/furniture",
    imageLabel: "New arrivals • Made for your moments",
  },
];

function SparkleIcon({ className = "" }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.75L14.5 9.5L21.25 12L14.5 14.5L12 21.25L9.5 14.5L2.75 12L9.5 9.5L12 2.75Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M19 2.5V6.5M17 4.5H21M4 17.5V21.5M2 19.5H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-section home-hero-premium relative isolate overflow-hidden lg:min-h-[680px]" aria-label="Avalon featured collections">
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={active === 0}
          className="object-cover object-[62%_center] transition-opacity duration-700"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f8f5f0_0%,rgba(248,245,240,0.98)_27%,rgba(248,245,240,0.88)_39%,rgba(248,245,240,0.42)_54%,rgba(248,245,240,0.06)_70%,transparent_80%)]" />
        <div className="absolute inset-y-0 left-[38%] z-[1] w-[18%] bg-gradient-to-r from-[#f8f5f0]/60 via-[#f8f5f0]/20 to-transparent blur-2xl" />
        <div className="home-hero-premium__image-badge absolute bottom-10 right-[7%] z-10 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/85 px-5 py-3.5 shadow-[0_16px_44px_rgba(43,31,19,0.14)] backdrop-blur-xl">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f0d8d8] bg-white text-[#ed1c24]">
            <span className="relative block text-[11px] font-black leading-none tracking-[-0.08em]">A<span className="absolute -right-1 -top-1.5 h-2 w-2 bg-[#ed1c24]" /></span>
          </span>
          <span className="pr-1">
            <span className="block text-[10px] font-black uppercase tracking-[0.16em] text-[#ed1c24]">AVALON <span className="text-[#191919]">LIFESTYLE</span></span>
            <span className="mt-1 block font-serif text-sm text-[#29241f]">{slide.imageLabel}</span>
          </span>
        </div>
      </div>

      <div className="hero-left-wedge hero-left-wedge--home hidden lg:block" aria-hidden="true" />

      <div className="hero-section__mobile-tablet-stack relative z-10 max-lg:flex max-lg:flex-col lg:contents">
        <div className="hero-section__mobile-media relative z-0 [margin-inline:0px] h-[min(64vw,22rem)] w-full overflow-hidden rounded-2xl border border-[#e9dfd3] bg-[#f8f5f0] shadow-[0_12px_32px_rgba(54,39,25,0.08)] sm:[margin-inline:0px] sm:h-[380px] lg:hidden max-md:order-1 md:max-lg:order-2">
          <Image
            key={slide.image + "-mobile"}
            src={slide.image}
            alt={slide.alt}
            fill
            priority={active === 0}
            className="object-cover object-[60%_center]"
            sizes="100vw"
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-white/70 bg-white/88 px-3 py-2 shadow-md backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-wide text-[#ed1c24]">AVALON</span>
            <span className="font-serif text-xs text-[#29241f]">{slide.imageLabel}</span>
          </div>
        </div>

        <div className="hero-section__copy container-avalon relative z-10 flex min-h-0 items-center py-10 max-md:order-2 sm:py-14 md:max-lg:order-1 lg:min-h-[680px] lg:py-20">
          <div className="max-w-xl lg:w-[45%]">
            <h1 className="mb-6 max-w-lg font-serif text-[2.75rem] leading-[1.06] tracking-[-0.035em] text-[#24211d] sm:text-6xl lg:text-[4.35rem]">
              {slide.title}
              <span className="home-hero-premium__headline-accent block">{slide.highlight}</span>
            </h1>
            <p className="mb-8 max-w-md text-[15px] leading-[1.85] text-[#6e665d] md:text-base">{slide.description}</p>
            <div className="mb-9 flex flex-wrap items-center gap-4 lg:mb-12">
              <Link href={slide.href} className="group inline-flex items-center gap-3 rounded-full bg-[#25221e] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,34,30,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9c744c] hover:shadow-lg">
                {slide.primary}<span className="transition-transform duration-300 group-hover:translate-x-1"><ArrowIcon /></span>
              </Link>
              <Link href={slide.secondaryHref} className="group inline-flex items-center gap-2 text-sm font-semibold text-[#494139] transition-colors hover:text-[#9c744c]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c8b5] transition-all duration-300 group-hover:border-[#9c744c] group-hover:bg-[#9c744c] group-hover:text-white"><ArrowIcon /></span>
                {slide.secondary}
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#e5ddd3] pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8a8177]">
                <span className="inline-flex items-center gap-2"><SparkleIcon className="h-4 w-4 text-[#b08a60]" /> Thoughtful design</span>
                <span>Everyday comfort</span>
              </div>
              <div className="flex items-center gap-2" role="group" aria-label="Homepage banner slides">
                {slides.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={"Show banner " + (index + 1)}
                    aria-pressed={active === index}
                    className={active === index ? "h-2.5 w-8 rounded-full bg-[#9c744c] transition-all" : "h-2.5 w-2.5 rounded-full bg-[#d6c8b8] transition-all hover:bg-[#b08a60]"}
                  />
                ))}
                <span className="ml-1 text-[10px] tabular-nums text-[#8a8177]">0{active + 1} / 02</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
