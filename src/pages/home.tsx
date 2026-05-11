import { useEffect, useState } from "react";
import profile from "../../src/assets/Foto_de_Augusto_Sousa_(6).jpg";

export default function HomePage() {
    const [isHeroVisible, setIsHeroVisible] = useState(false);

    useEffect(() => {
        setIsHeroVisible(true);
    }, []);

    return(
        <section
        id="home"
        className="relative flex min-h-[100dvh] max-h-[100dvh] overflow-hidden"
      >
        <div className="absolute inset-0 grid grid-cols-2 max-sm:grid-cols-1">
          <div className="bg-background flex-1 max-sm:hidden" />
          <div className="relative flex-1 overflow-hidden">
            <img
              src={profile}
              alt="Alexssandra Gaetana"
              className="w-full h-full object-cover object-[center_22%] scale-125 lg:object-center "
            />
            <div className="absolute inset-0 bg-gradient-to-r max-sm:bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r max-sm:bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute -inset-5 rounded-sm bg-gradient-to-br from-background/15 via-transparent to-transparent blur-2xl" />
            <div className="absolute size-[500px] lg:[800px] top-0 right-0 rounded-full bg-gradient-to-bl from-primary/80 via-transparent to-transparent blur-2xl mix-blend-overlay" />
          </div>
        </div>
        <div
          className={`relative z-10 flex min-h-0 flex-1 flex-row items-center max-sm:items-end max-sm:pb-20 px-6 sm:px-10 transition-all duration-700 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-lg:max-w-sm text-left text-muted space-y-8 max-sm:space-y-6">
              <span className="font-manrope text-sm max-sm:text-xs uppercase tracking-[0.35em] text-primary">
                Promotora de vendas
              </span>

              <h1 className={`font-noto-serif mt-5 text-2xl sm:text-5xl lg:text-6xl transition-all duration-700 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}>
                Elegância que
                <span className="block text-primary">
                  conecta marcas
                </span>
                e pessoas
              </h1>

              <p
                className={`max-w-xl text-lg max-sm:text-base  font-manrope leading-relaxed text-muted-foreground sm:text-xl text-justify transition-all duration-700 delay-150 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}
              >
                Experiências premium em perfumaria e beleza para elevar a
                presença da sua marca no ponto de venda.
              </p>

              <a
                href="#contact"
                className={`max-sm:w-full max-sm:text-center max-sm:flex max-sm:justify-center inline-flex items-center bg-gradient-to-r from-primary to-primary-foreground px-8 py-3 max-sm:py-2 text-sm font-semibold uppercase tracking-[0.2em] text-background hover:bg-amber-400 transition-all duration-700 delay-300 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}
              >
                Entre em Contato
              </a>
            </div>
          </div>
        </div>
      </section>
    )
}