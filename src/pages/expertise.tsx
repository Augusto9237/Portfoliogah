import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

  const portfolioItems = [
    {
      image:
        "https://rnews.com.br/wp-content/uploads/2026/02/melhores-perfumes-femininos.webp",
      title: "Perfumaria Designer",
      description:
        "Fragrâncias de marcas renomadas, com abordagem consultiva para identificar o perfume ideal para cada cliente.",
    },
    {
      image:
        "https://images.tcdn.com.br/img/img_prod/1101389/perfume_arabe_masculino_sultan_al_lail_al_wataniah_eau_de_parfum_100ml_1659_2_e966bb9a3043916f0009516a20b64aff.jpeg",
      title: "Perfumaria Árabe",
      description:
        "Linhas exclusivas e intensas, com foco em notas marcantes e experiência olfativa sofisticada.",
    },
    {
      image:
        "https://www.dior.com/on/demandware.static/-/Library-Sites-DiorSharedLibrary/default/dwc804892b/images/beauty/03-SKINCARE/2024/PRESTIGE-LES-NECTARS-DE-ROSE/E100000027_E02_GHC.jpg",
      title: "Skincare",
      description:
        "Cuidados com a pele orientados por tipo e necessidade, promovendo saúde, tratamento e bem-estar.",
    },
    {
      image:
        "https://i0.wp.com/thenewburygirl.com/wp-content/uploads/2020/01/The-Ultimate-List-of-Celebrity-Makeup-Brands-Celebrity-Beauty-Brands-Fenty-Beauty-Flower-Beauty-KKW-Beauty-Kylie-Cosmetics-9.jpg?resize=3554%2C2843&ssl=1",
      title: "Maquiagem",
      description:
        "Seleção de cosméticos com demonstração prática, valorizando a beleza e elevando a experiência de compra.",
    },
  ];

  
export default function ExpertisePage() {
    return (
        <section id="expertise" className="bg-background min-h-[100dvh] lg:max-h-[100dvh] px-6 py-20">
            <div className="max-w-6xl mx-auto text-center">
                <span className="font-manrope text-sm max-sm:text-xs uppercase tracking-[0.35em] text-primary">
                    Expertise
                </span>
                <h2 className="mt-5 font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl text-muted">
                    Criando experiências excepcionais de beleza
                </h2>

                <div className="grid md:grid-cols-2 gap-8 max-sm:gap-6 mt-8 max-sm:mt-6">
                    {portfolioItems.map((item, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-border"
                        >
                            <div className="aspect-[5/3] overflow-hidden">
                                <ImageWithFallback
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent flex items-end">
                                <div className="p-6 max-sm:p-3 text-muted text-left">
                                    <h3 className="text-2xl max-sm:text-base mb-2 font-noto-serif">
                                        {item.title}
                                    </h3>
                                    <p className="text-muted-foreground font-manrope text-lg max-sm:text-sm">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}