import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import profileImg from "../assets/Foto_de_Augusto_Sousa.jpg";
import { Gem, Star, Target } from "lucide-react";

const specializations = [
    {
      icon: Gem,
      title: "Atendimento consultivo",
      description:
        "Especialista em marcas de perfumes e cosméticos de luxo",
    },
    {
      icon: Star,
      title: "Experiência premium",
      description:
        "Construindo relacionamentos duradouros com clientes exigentes",
    },
    {
      icon: Target,
      title: "Foco em resultado",
      description:
        "Desempenho consistente com histórico comprovado",
    },
  ];

export default function AboutPage() {
    return(
        <section id="about" className="flex min-h-[100dvh] bg-background px-6 pt-20">
        <div className="mx-auto max-w-6xl flex-1 items-center gap-10 grid md:grid-cols-2">
          <div className="relative flex-1">
            <div className="absolute -inset-5 rounded-sm bg-gradient-to-br from-primary/15 via-transparent to-transparent blur-2xl" />

            <ImageWithFallback
              src={profileImg}
              alt="Retrato de Alexssandra Gaetana"
              className="h-full w-full object-cover border border-border"
            />

          </div>

          <div className="text-muted">
            <span className="font-manrope text-sm max-sm:text-xs uppercase tracking-[0.35em] text-primary">
              Sobre Mim
            </span>
            <h2 className="font-noto-serif font-noto-serif mt-5 text-2xl sm:text-5xl lg:text-6xl leading-tight text-muted">
              Presença que inspira,
              <br />
              resultados que permanecem.
            </h2>

            <p className="mt-8 max-sm:mt-6 max-w-xl font-manrope text-lg max-sm:text-base leading-relaxed text-muted-foreground text-justify">
              Promotora de vendas especializada em perfumaria e beleza de alto padrão, com mais de 7 anos de experiência no atendimento consultivo e foco em conversão. Possuo formação em Marketing, o que me permite entender o comportamento do cliente e aplicar estratégias que aumentam o engajamento e as vendas. Como maquiadora profissional, agrego conhecimento técnico que potencializa a experiência do cliente e valoriza os produtos. Atuo criando conexões reais entre marca e consumidor, transformando atendimento em resultado.
            </p>

            <div className="mt-10 grid max-w-lg grid-cols-3 max-sm:grid-cols-2 gap-4">
              {specializations.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="flex gap-2 items-center">
                    <div className="w-10 h-10 min-w-10 bg-primary rounded-full flex items-center justify-center">
                      <Icon className="size-5 text-secondary" />
                    </div>
                    <p className="font-manrope text-xs uppercase tracking-[0.22em] text-muted-foreground">
                      {spec.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    )
}