import { ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Solutions() {
  const { t, lang } = useLanguage();

  const isArabic = lang === "ar";

  return (
    <section className="bg-[#d8ebfb] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          {/* Decorative square */}
          <div className="mb-6 h-14 w-14 rounded-sm bg-white shadow-sm" />

          <h2 className="text-4xl font-serif font-semibold leading-tight text-[#0B3B82] md:text-5xl">
            {t.solutionsTitle}
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
            {t.solutionsDescription}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {t.solutions.map((solution) => (
            <article
              key={solution}
              className="
                group
                relative
                flex
                min-h-[170px]
                cursor-pointer
                flex-col
                justify-center
                overflow-hidden
                rounded-sm
                bg-white
                p-8
                shadow-sm
                transition-all
                duration-200
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              <h3 className="max-w-[90%] text-2xl font-serif leading-snug text-[#0B3B82]">
                {solution}
              </h3>
              <div
                className={`
                  absolute bottom-6
                  ${isArabic ? "left-6" : "right-6"}
                  transition-transform
                  duration-200
                  group-hover:translate-x-1
                `}
              >
                {isArabic ? (
                  <ArrowLeft
                    size={18}
                    strokeWidth={2}
                    className="text-[#0B5ED7]"
                  />
                ) : (
                  <ArrowRight
                    size={18}
                    strokeWidth={2}
                    className="text-[#0B5ED7]"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
