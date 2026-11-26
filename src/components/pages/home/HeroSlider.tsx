"use client";
import ButtonLink from "@/components/ui/buttons/ButtonLink";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { PiArrowRightBold } from "react-icons/pi";

interface Slide {
  badge: string;
  title: string;
  description: string;
}

const AUTOPLAY_DELAY = 6000;

export default function HeroSlider() {
  const t = useTranslations("home.hero");
  const slides = t.raw("slides") as Slide[];

  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(
      () => setSelected((current) => (current + 1) % slides.length),
      AUTOPLAY_DELAY,
    );
    return () => clearInterval(id);
  }, [paused, selected, slides.length]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t("slider.label")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div aria-live="off" className="grid">
        {slides.map((slide, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          const active = index === selected;

          return (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={t("slider.slideOf", {
                current: index + 1,
                total: slides.length,
              })}
              inert={!active}
              aria-hidden={!active}
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-900",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className="space-y-4">
                <p className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest text-accent-400">
                  <span aria-hidden="true" className="h-px w-8 bg-accent-500" />
                  {slide.badge}
                </p>
                <Heading className="max-w-xl lg:max-w-2xl text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-on-dark rtl:leading-snug">
                  {slide.title}
                </Heading>
                <p className="max-w-[85%] sm:max-w-[70%] lg:max-w-xl mt-5 md:mt-6 text-sm md:text-base text-on-dark-secondary">
                  {slide.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-8 md:mt-10">
                <ButtonLink
                  href="/services"
                  size="lg"
                  variant="primary"
                  icon={PiArrowRightBold}
                  flipIconOnRtl
                >
                  {t("actions.requestService")}
                </ButtonLink>
                <ButtonLink href="/store" size="lg" variant="outline-light">
                  {t("actions.ourStore")}
                </ButtonLink>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 md:mt-8 flex items-center justify-end">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setSelected(index)}
            aria-label={t("slider.goTo", { number: index + 1 })}
            aria-current={index === selected ? "true" : undefined}
            className="group inline-flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "block h-2 rounded-full transition-all duration-(--dur-s)",
                index === selected
                  ? "w-8 bg-accent-500"
                  : "w-2 bg-on-dark-muted group-hover:bg-accent-300",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
