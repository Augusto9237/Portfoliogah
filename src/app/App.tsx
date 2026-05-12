import React, { useEffect, useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";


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
import  HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import ExpertisePage from "@/pages/expertise";
import PortfolioPage from "@/pages/portfolio";


export default function App() {
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setIsHeroVisible(true);
    });

    return () => cancelAnimationFrame(frameId);
  }, []);


  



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
      <HomePage/>

      {/* About Section */}
      <AboutPage/>
     
      {/* Portfolio Gallery */}
      <ExpertisePage/>

      {/* Portfolio Slider Section */}
      <PortfolioPage/>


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
                    <span className="uppercase tracking-[0.18em] text-muted max-sm:text-sm">Atendimento Rápido</span>
                  </div>
                  <FieldLabel
                    htmlFor="contact-name"
                    className="block text-sm  tracking-[0.18em] text-muted-foreground"
                  >
                    Prefere falar direto?
                  </FieldLabel>
                  <a
                    href="https://wa.me/5591991480193?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20promotoria."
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
                    <span className="uppercase tracking-[0.18em] text-muted max-sm:text-sm">Outros Contatos</span>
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
