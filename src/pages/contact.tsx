import EmailForm from "@/app/components/email-form";
import { Card } from "@/components/ui/card";
import { FieldDescription, FieldLabel } from "@/components/ui/field";
import { Mail, MapPin, Phone, Zap } from "lucide-react";

export default function ContactPage(){
    return(
        <section id="contact" className="bg-background py-14 max-sm:px-5">
        <div className="mx-auto max-w-6xl flex-1 py-8">
          <div className="text-center">
            <span className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              Vamos conversar? 
            </span>
            <h2 className="mt-5 font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl text-muted">
              Pronto para impulsionar sua marca no ponto de venda
            </h2>
            <p className="mx-auto mt-6 font-manrope max-w-2xl text-base text-muted-foreground sm:text-lg">
              Solicite uma promotora de vendas especializada e transfome atendimento em resultados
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
    )
}