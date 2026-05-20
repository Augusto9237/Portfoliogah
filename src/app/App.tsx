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
import ContactPage from "@/pages/contact";


export default function App() {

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
      <ContactPage/>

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
