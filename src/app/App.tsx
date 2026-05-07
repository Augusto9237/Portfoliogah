import React, { useEffect, useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import profileImg from "../assets/Foto_de_Augusto_Sousa.jpg";
import img8 from "../assets/Foto_de_Augusto_Sousa_(8).jpg";
import img6 from "../assets/Foto_de_Augusto_Sousa_(6).jpg";
import img5 from "../assets/Foto_de_Augusto_Sousa_(5).jpg";
import img4 from "../assets/Foto_de_Augusto_Sousa_(4).jpg";
import img3 from "../assets/Foto_de_Augusto_Sousa_(3).jpg";
import img2 from "../assets/Foto_de_Augusto_Sousa_(2).jpg";
import img1 from "../assets/Foto_de_Augusto_Sousa_(1).jpg";
import imgBase1 from "../assets/Foto_de_Augusto_Sousa-1.jpg";

import {
  Mail,
  Phone,
  MapPin,
  Award,
  Briefcase,
  Star,
  Gem,
  Zap,
  Target
} from "lucide-react";
import { MenuLinks } from "@/components/menu-links";
import EmailForm from "./components/email-form";
import { FieldDescription, FieldLabel } from "@/components/ui/field";
import { Card } from "./components/ui/card";
import { CarouselPortfolio } from "./components/carousel-portfolio";
import { cn } from "@/lib/utils";


export default function App() {
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setIsHeroVisible(true);
    });

    return () => cancelAnimationFrame(frameId);
  }, []);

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

  const carouselImages = [
    {
      id: 1,
      img: img8,
      title: "Imagem 8",
      description: "Descrição da imagem 8",
    },
    {
      id: 2,
      img: img6,
      title: "Imagem 6",
      description: "Descrição da imagem 6",
    },
    {
      id: 3,
      img: img5,
      title: "Imagem 5",
      description: "Descrição da imagem 5",
    },
    {
      id: 4,
      img: img4,
      title: "Imagem 4",
      description: "Descrição da imagem 4",
    },
    {
      id: 5,
      img: img3,
      title: "Imagem 3",
      description: "Descrição da imagem 3",
    },
    {
      id: 6,
      img: img2,
      title: "Imagem 2",
      description: "Descrição da imagem 2",
    },
    {
      id: 7,
      img: img1,
      title: "Imagem 1",
      description: "Descrição da imagem 1",
    },
    {
      id: 8,
      img: imgBase1,
      title: "Imagem Base 1",
      description: "Descrição da imagem base 1",
    },
  ];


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



  return (
    <div className="min-h-screen w-full overflow-auto scroll-smooth bg-background flex flex-col">
      {/* Header Navigation */}
      <header className="font-noto-serif fixed inset-x-0 top-0 z-50 w-full backdrop-blur-md bg-foreground/80 border-b border-border/30 h-[80px] max-sm:h-[60px] flex items-center transition-all duration-500 ease-in-out">
        <div className="max-w-6xl w-full mx-auto py-4 max-sm:px-6 flex items-center justify-between">
          <a href="#home" className="text-2xl max-sm:text-base font-noto-serif text-muted uppercase">
            Alexssandra Gaetana
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className={cn("text-base  uppercase text-muted-foreground hover:text-muted transition-colors")}>
              Sobre Mim
            </a>
            <a href="#expertise" className={cn("text-base  uppercase text-muted-foreground hover:text-muted transition-colors")}>
              Expertise
            </a>
            <a href="#skills" className={cn("text-base  uppercase text-muted-foreground hover:text-muted transition-colors")}>
              Portfólio
            </a>
            <a href="#contact" className={cn("text-base  uppercase text-muted-foreground hover:text-muted transition-colors")}>
              Contato
            </a>
          </nav>
          {/* Mobile menu could be implemented here if needed, but keeping it simple for now */}
          <div className="md:hidden flex items-center gap-4">
            <MenuLinks />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[100vh] max-h-[100vh] overflow-hidden lg:pt-20"
      >
        <div className="absolute inset-0 grid grid-cols-2 max-sm:grid-cols-1">
          <div className="bg-background flex-1 max-sm:hidden" />
          <div className="relative flex-1 overflow-hidden">
            <img
              src={img6}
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

      {/* About Section */}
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

      {/* Portfolio Gallery */}
      <section id="expertise" className="bg-background min-h-[100vh] lg:max-h-[100vh] px-6 py-20">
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

      {/* Portfolio Slider Section */}
      <section id="skills" className="bg-background px-6 py-20 h-full max-h-[100dvh] min-h-screen">
        <div className="max-w-6xl mx-auto text-center">
          <span className="font-manrope text-sm max-sm:text-xs uppercase tracking-[0.35em] text-primary">
            Portfólio
          </span>
          <h2 className="mt-5 mb-8 font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl text-muted">
            Trabalhos Realizados
          </h2>
          <CarouselPortfolio carouselImages={carouselImages} />
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="bg-background py-14 max-sm:px-5">
        <div className="mx-auto max-w-6xl flex-1 py-8">
          <div className="text-center">
            <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              Contato
            </span>
            <h2 className="mt-5 font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl text-muted">
              Vamos impsulsionar as suas vendas
            </h2>
            <p className="mx-auto mt-6 font-manrope max-w-2xl text-base text-muted-foreground sm:text-lg">
              Entre em contato para agendar uma promotoria de vendas ou saber mais sobre nossos serviços.
            </p>
          </div>

          <div className="mt-8 max-sm:mt-6 grid gap-10 max-sm:gap-6 lg:grid-cols-2">
            <EmailForm />

            <div className="space-y-10 max-sm:space-y-6">
              <Card className="rounded-none border border-border/30 bg-foreground/80 p-6">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="uppercase tracking-[0.18em] text-muted">Atendimento Rápido</span>
                  </div>
                  <FieldLabel
                    htmlFor="contact-name"
                    className="block text-sm  tracking-[0.18em] text-muted-foreground"
                  >
                    Prefere falar direto?
                  </FieldLabel>
                  <a
                    href="https://wa.me/5591991480193?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consultoria."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center bg-gradient-to-r from-primary to-primary-foreground px-8 py-3 max-sm:py-2  text-sm font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-amber-400"
                  >
                    Falar no WhatsApp
                  </a>
                  <FieldDescription className="text-muted-foreground">
                    Resposta rápida em horário comercial
                  </FieldDescription>

                </div>
              </Card>

              <Card className="rounded-none border border-border/30 bg-foreground/80 p-6">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="uppercase tracking-[0.18em] text-muted">Outros Contatos</span>
                  </div>
                  <a className="flex items-center gap-3 border-b border-border pb-4 text-muted transition-colors hover:text-primary max-sm:text-sm">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>alegahcamtav@gmail.com</span>
                  </a>

                  <p className="flex items-center gap-3 border-b border-border pb-4 text-muted transition-colors hover:text-primary max-sm:text-sm">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>(91) 99148-0193</span>
                  </p>

                  <p className="flex items-center gap-3 border-b border-border pb-4 text-muted max-sm:text-sm">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Av. Roberto Camelier, 1517, Jurunas, Belém - PA</span>
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto w-full shrink-0 border-t border-border/30 bg-background px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <p className="font-noto-serif text-sm uppercase tracking-[0.2em] text-muted">
            Alexssandra Gaetana
          </p>
          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <a href="#home" className="transition-colors hover:text-primary">Inicio</a>
            <a href="#skills" className="transition-colors hover:text-primary">Portfolio</a>
            <a href="#contact" className="transition-colors hover:text-primary">Contato</a>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            © 2026 Alexssandra Gaetana. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
