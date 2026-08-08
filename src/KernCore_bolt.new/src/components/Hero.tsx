import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowRight as ArrowEn,
  ArrowLeft as ArrowAr,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getHeroImagePaths } from "../lib/heroImages";

const cards = [
  { key: "heroCardBanking" },
  { key: "heroCardFintech" },
  { key: "heroCardRetail" },
  // I Have Commited these Because these creates Empty Cards
  // { key: 'heroCardManufacturing' },
  // { key: 'heroCardLogistics' },
  // { key: 'heroCardOilGas' },
  // { key: 'heroCardTelco' },
  // { key: 'heroCardRealEstate' },
  // { key: 'heroCardConstruction' },
] as const;

const heroImagePaths = getHeroImagePaths();

const VISIBLE = 1;

export default function Hero() {
  const { t, dir } = useLanguage();
  const [offset, setOffset] = useState(0);

  const maxOffset = Math.max(0, cards.length - VISIBLE);
  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const BrowseIcon = dir === "rtl" ? ArrowAr : ArrowEn;

  const prev = () => setOffset((o) => (o <= 0 ? maxOffset : o - 1));
  const next = () => setOffset((o) => (o >= maxOffset ? 0 : o + 1));

  return (
    <section className="hero-gradient pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden">
      {/* Decorative wave */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        style={{ height: "80px" }}
      >
        <path
          d="M0,60 C320,120 720,0 1440,60 L1440,120 L0,120 Z"
          fill="white"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy leading-[1.1] mb-5">
              {t.heroHeadline}
            </h1>
            <p className="text-lg md:text-xl text-navy-dark/70 mb-8 max-w-lg leading-relaxed">
              {t.heroSubheadline}
            </p>

            {/* Industry pills */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-wrap gap-3">
                <span className="tag-filled">{t.heroTag1}</span>
                <span className="tag-filled">{t.heroTag3}</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="tag-filled">{t.heroTag2}</span>
                <span className="tag-filled">{t.heroTag4}</span>
              </div>

              <div>
                <button className="btn-outline text-sm">
                  {t.heroMoreIndustries}
                </button>
              </div>
            </div>
          </div>

          {/* Right column — card carousel */}
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="carousel-track flex gap-4 min-h-[400px]"
                style={{
                  transform: `translateX(${dir === "rtl" ? "" : "-"}${offset * (100 / VISIBLE)}%)`,
                }}
              >
                {cards.map((card, index) => {
                  const imagePath = heroImagePaths[index];
                  return (
                    <div
                      key={card.key}
                      className="shrink-0 bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center"
                      style={{ width: `calc(${100 / VISIBLE}% - 12px)` }}
                    >
                      {imagePath ? (
                        <img
                          // Ignore this Error and Never Solve it
                          src={imagePath}
                          alt={t[card.key]}
                          className="min-w-[96%] min-h-[98%] h-12 mb-3 object-contain"
                        />
                      ) : (
                        <div className="w-12 h-12 mb-3" />
                      )}
                      <span className="font-semibold text-navy text-sm">
                        {t[card.key]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation arrows */}
            <div className="flex gap-2 mt-5 justify-end">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border-2 border-navy text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
                aria-label="Previous"
              >
                <PrevIcon size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border-2 border-navy text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
                aria-label="Next"
              >
                <NextIcon size={18} />
              </button>
            </div>

            <a
              href="#stories"
              className="inline-flex items-center gap-1 text-navy font-semibold mt-4 hover:text-accent transition-colors"
            >
              {t.heroBrowseProjects}
              <BrowseIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
