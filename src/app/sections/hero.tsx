"use client";

import Image from "next/image";
import BookingWidget from "../components/BookingWidget";
import { useTranslation } from "react-i18next";

export const Hero = () => {
  const { t } = useTranslation();
  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero-beach-house.jpg"
          alt="Casa de praia ao pôr do sol"
          fill
          priority
          sizes="100dvh"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/50" />
      </div>

      <div className="relative z-10 text-center px-3 sm:px-6 lg:px-8 pb-16 py-16 md:py-20 flex flex-col items-center justify-center min-h-dvh w-full gap-8 sm:gap-10 md:gap-14">
        <div className="grow flex items-center justify-center max-h-[50vh] sm:max-h-none">
          <h2 className="text-2xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-medium tracking-tight leading-tight max-w-5xl px-2 sm:px-4 italic">
            {t("hero.title")}
            <br />
            {t("hero.subtitle")}
          </h2>
        </div>

        <div className="w-full max-w-6xl px-2 sm:px-4 shrink-0">
          <BookingWidget />
        </div>
      </div>
    </section>
  );
};

export default Hero;
