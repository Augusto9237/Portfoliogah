import React, { useEffect, useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import profileImg from "../imports/Foto_de_Augusto_Sousa.jpg";
import img8 from "../imports/Foto_de_Augusto_Sousa_(8).jpg";
import img6 from "../imports/Foto_de_Augusto_Sousa_(6).jpg";
import img5 from "../imports/Foto_de_Augusto_Sousa_(5).jpg";
import img4 from "../imports/Foto_de_Augusto_Sousa_(4).jpg";
import img3 from "../imports/Foto_de_Augusto_Sousa_(3).jpg";
import img2 from "../imports/Foto_de_Augusto_Sousa_(2).jpg";
import img1 from "../imports/Foto_de_Augusto_Sousa_(1).jpg";
import imgBase1 from "../imports/Foto_de_Augusto_Sousa-1.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import {
  Mail,
  Phone,
  MapPin,
  Award,
  Briefcase,
  Star,
  Gem
} from "lucide-react";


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
        "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdpgEz-wSH-KETmXIqGUuDOv1bj40rk7Sser6LhGLT2ajTMEJhHKH1_VQdNtwuOdPFlgouVgiodGD3L_3rb4OBR4rl6XLaZAKDySSEahjwvttjI2OJ0QI5abljhNPJYZ-Wm7dMknA10LqLfLG4Mt41cu4LL?key=2R7B61OKkoPXoutft4HHdw",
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

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const specializations = [
    {
      icon: Award,
      title: "Marcas Premium",
      description:
        "Especialista em marcas de perfumes e cosméticos de luxo",
    },
    {
      icon: Star,
      title: "Relacionamento com Clientes",
      description:
        "Construindo relacionamentos duradouros com clientes exigentes",
    },
    {
      icon: Briefcase,
      title: "Excelência em Vendas",
      description:
        "Desempenho consistente com histórico comprovado",
    },
    {
      icon: Gem,
      title: "Brand Day & Eventos",
      description:
        "Desempenho consistente com histórico comprovado",
    },
  ];

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Contato via landing page - ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
    );

    window.location.href = `mailto:alegahcamtav@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen w-full overflow-auto scroll-smooth bg-background flex flex-col">
      {/* Header Navigation */}
      <header className="font-noto-serif fixed inset-x-0 top-0 z-50 w-full backdrop-blur-md bg-foreground/80 border-b border-border/30 h-[80px] flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-500 ease-in-out">
        <div className="max-w-6xl w-full mx-auto py-4 max-sm:px-6 flex items-center justify-between">
          <a href="#home" className="text-2xl max-sm:text-base font-noto-serif text-muted uppercase">
            Alexssandra Gaetana
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-base  uppercase text-muted-foreground hover:text-muted transition-colors">Sobre Mim</a>
            <a href="#expertise" className="text-base  uppercase text-muted-foreground hover:text-muted transition-colors">Expertise</a>
            <a href="#skills" className="text-base  uppercase text-muted-foreground hover:text-muted transition-colors">Portfólio</a>
            <a href="#contact" className="text-base  uppercase text-muted-foreground hover:text-muted transition-colors">Contato</a>
          </nav>
          {/* Mobile menu could be implemented here if needed, but keeping it simple for now */}
          <div className="md:hidden flex items-center gap-4">
            <a href="#contact" className="text-sm font-medium text-primary">Contato</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen overflow-hidden lg:pt-20 "
      >
        <img
          src={img6}
          alt="Alexssandra Gaetana"
          className="absolute inset-0 h-full w-full object-cover max-sm:-mt-20 lg:pl-[12%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r max-sm:bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r max-sm:bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r max-sm:bg-gradient-to-t from-background/80 via-background/50 to-background/5" />

        <div
          className={`relative z-10 flex min-h-screen items-center max-sm:items-end max-sm:pb-28 px-6 sm:px-10 transition-all duration-700 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-3xl text-left text-muted">
              <h1
                className={`font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl transition-all duration-700 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}
              >
                Promotora de Vendas
                <br />
                Perfumaria & Beleza
              </h1>

              <p
                className={`mt-8 max-sm:mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl text-justify transition-all duration-700 delay-150 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}
              >
                Transformando sonhos de beleza em realidade através de consultorias personalizadas e conhecimento especializado nas melhores fragrâncias e cosméticos.
              </p>

              <a
                href="#contact"
                className={`mt-8 max-sm:mt-6 max-sm:w-full max-sm:text-center max-sm:flex max-sm:justify-center inline-flex items-center bg-gradient-to-r from-primary to-primary-foreground px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-background hover:bg-amber-400 transition-all duration-700 delay-300 ease-out ${isHeroVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`}
              >
                Entre em Contato
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-background px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 md:grid md:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-5 rounded-sm bg-gradient-to-br from-primary/15 via-transparent to-transparent blur-2xl" />
           
              <ImageWithFallback
                src={profileImg}
                alt="Retrato de Alexssandra Gaetana"
                className="aspect-[4/5] w-full object-cover"
              />
          
          </div>

          <div className="text-muteds">
            <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              Sobre Mim
            </span>
            <h2 className="mt-5 font-noto-serif text-4xl leading-tight text-muted sm:text-5xl">
              Elegância Invisível,
              <br />
              Presença Memorável
            </h2>

            <p className="mt-8 max-w-xl font-manrope text-lg leading-relaxed text-muted-foreground text-justify">
              Promotora de vendas especializada em perfumaria e beleza de alto padrão, com mais de 7 anos de experiência no atendimento consultivo e foco em conversão. Possuo formação em Marketing, o que me permite entender o comportamento do cliente e aplicar estratégias que aumentam o engajamento e as vendas. Como maquiadora profissional, agrego conhecimento técnico que potencializa a experiência do cliente e valoriza os produtos. Atuo criando conexões reais entre marca e consumidor, transformando atendimento em resultado.
            </p>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-4 border-t border-zinc-800 pt-6">
              {specializations.map((spec, index) => {
                const Icon = spec.icon;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div className="size-10 mx-auto bg-primary rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <p className="mt-2 font-manrope text-xs uppercase tracking-[0.22em] text-muted-foreground">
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
      <section id="expertise" className="bg-background px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            Expertise
          </span>
          <h2 className="mt-5 font-noto-serif text-4xl leading-tight text-muted sm:text-5xl">
            Criando experiências excepcionais de beleza
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[5/3] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end">
                  <div className="p-6 text-muted">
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
      <section id="skills" className="bg-background px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            Portfolio
          </span>
          <h2 className="mt-5 mb-8 font-noto-serif text-4xl leading-tight text-muted sm:text-5xl">
            Trabalhos Realizados
          </h2>
          <Slider {...sliderSettings}>
            {carouselImages.map((items) => (
              <div key={items.id} className="px-3 outline-none relative">
                <div className="aspect-[4/5] overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src={items.img}
                    alt={items.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end">
                  <div className="p-6 text-muted">
                    <h3 className="text-2xl mb-2 font-noto-serif">
                      {items.title}
                    </h3>
                    <p className="text-muted-foreground font-manrope text-lg">
                      {items.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-background px-6 py-20">
        <div className="mx-auto max-w-6xl border border-border/30 bg-foreground/80 px-8 py-14 sm:px-14">
          <div className="text-center">
            <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              Contato
            </span>
            <h2 className="mt-5 font-noto-serif text-4xl leading-tight text-muted sm:text-5xl">
              Vamos Conversar
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg">
              Pronta para descobrir sua fragrancia perfeita ou criar uma experiencia de beleza exclusiva.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm uppercase tracking-[0.18em] text-zinc-400">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full border border-zinc-700 bg-background/70 px-4 py-3 text-zinc-100 outline-none transition-colors focus:border-primary"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm uppercase tracking-[0.18em] text-zinc-400">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full border border-zinc-700 bg-background/70 px-4 py-3 text-zinc-100 outline-none transition-colors focus:border-primary"
                  placeholder="voce@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm uppercase tracking-[0.18em] text-zinc-400">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none border border-zinc-700 bg-background/70 px-4 py-3 text-zinc-100 outline-none transition-colors focus:border-primary"
                  placeholder="Escreva sua mensagem..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center bg-gradient-to-r from-primary to-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-amber-400"
              >
                Enviar por e-mail
              </button>
            </form>

            <div className="space-y-6">
              <a
                href="mailto:alegahcamtav@gmail.com"
                className="flex items-center gap-3 border-b border-zinc-800 pb-4 text-zinc-300 transition-colors hover:text-primary"
              >
                <Mail className="h-5 w-5 text-primary" />
                <span>alegahcamtav@gmail.com</span>
              </a>

              <a
                href="tel:+5591991480193"
                className="flex items-center gap-3 border-b border-zinc-800 pb-4 text-zinc-300 transition-colors hover:text-primary"
              >
                <Phone className="h-5 w-5 text-primary" />
                <span>(91) 99148-0193</span>
              </a>

              <div className="flex items-center gap-3 border-b border-zinc-800 pb-4 text-zinc-300">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Belém - PA</span>
              </div>

              <a
                href="https://wa.me/5591991480193?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consultoria."
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center bg-gradient-to-r from-primary to-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-amber-400"
              >
                Falar direto no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-background px-6 py-10">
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