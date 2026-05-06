import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FieldDescription, FieldLabel } from "@/components/ui/field";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const CONTACT_EMAIL = "alegahcamtav@gmail.com";

const contactSchema = z.object({
  nome: z.string().min(2, "Informe seu nome."),
  email: z.string().email("E-mail inválido."),
  mensagem: z.string().min(10, "Escreva uma mensagem com pelo menos 10 caracteres."),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function EmailForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { nome: "", email: "", mensagem: "" },
  });

  function onSubmit(values: ContactValues) {
    const subject = encodeURIComponent(
      `Contato pelo portfólio — ${values.nome}`,
    );
    const body = encodeURIComponent(
      `Nome: ${values.nome}\nE-mail: ${values.email}\n\n${values.mensagem}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    reset();
  }

  return (
    <Card className="rounded-none border border-border/30 bg-foreground/80 p-6">
      <form
        className="space-y-5"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-2">
          <FieldLabel htmlFor="contato-nome" className="text-muted-foreground">
            Nome
          </FieldLabel>
          <Input
            id="contato-nome"
            autoComplete="name"
            aria-invalid={Boolean(errors.nome)}
            className="rounded-none border-border/40 bg-background/50"
            {...register("nome")}
          />
          {errors.nome ? (
            <FieldDescription className="text-destructive">
              {errors.nome.message}
            </FieldDescription>
          ) : null}
        </div>

        <div className="space-y-2">
          <FieldLabel htmlFor="contato-email" className="text-muted-foreground">
            E-mail
          </FieldLabel>
          <Input
            id="contato-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className="rounded-none border-border/40 bg-background/50"
            {...register("email")}
          />
          {errors.email ? (
            <FieldDescription className="text-destructive">
              {errors.email.message}
            </FieldDescription>
          ) : null}
        </div>

        <div className="space-y-2">
          <FieldLabel htmlFor="contato-mensagem" className="text-muted-foreground">
            Mensagem
          </FieldLabel>
          <Textarea
            id="contato-mensagem"
            rows={5}
            aria-invalid={Boolean(errors.mensagem)}
            className="rounded-none border-border/40 bg-background/50 min-h-[120px]"
            {...register("mensagem")}
          />
          {errors.mensagem ? (
            <FieldDescription className="text-destructive">
              {errors.mensagem.message}
            </FieldDescription>
          ) : null}
        </div>

        <Button
          type="submit"
          className="w-full rounded-none bg-gradient-to-r from-primary to-primary-foreground uppercase tracking-[0.2em] text-background hover:bg-amber-400"
        >
          Enviar mensagem
        </Button>

        <FieldDescription className="text-muted-foreground text-center">
          Abre o aplicativo de e-mail do seu dispositivo para concluir o envio.
        </FieldDescription>
      </form>
    </Card>
  );
}
