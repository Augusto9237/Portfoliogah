import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, type Resolver } from "react-hook-form"
import * as z from "zod/v4"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail } from "lucide-react"
import { Card } from "./ui/card"

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe pelo menos 2 caracteres.")
    .max(120, "O nome não pode exceder 120 caracteres."),
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Informe um e-mail válido."),
  message: z
    .string()
    .trim()
    .min(10, "A mensagem deve ter pelo menos 10 caracteres.")
    .max(4000, "A mensagem não pode exceder 4000 caracteres."),
})

type FormValues = z.infer<typeof formSchema>

const formResolver = zodResolver(
  formSchema as unknown as Parameters<typeof zodResolver>[0]
) as unknown as Resolver<FormValues>

export default function EmailForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  )

  const form = useForm<FormValues>({
    resolver: formResolver,
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
    mode: "onTouched",
  })

  async function onSubmit(values: FormValues) {
    setSubmitStatus("idle")

    const formData = new FormData()
    formData.append("access_key", "a274964a-8088-4d5e-ac02-bb0956f901a4")
    formData.append("name", values.name)
    formData.append("email", values.email)
    formData.append("message", values.message)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })

      const data = (await response.json()) as { success?: boolean }

      if (data.success) {
        setSubmitStatus("success")
        form.reset()
      } else {
        setSubmitStatus("error")
      }
    } catch {
      setSubmitStatus("error")
    }
  }

  return (
    <Card className="rounded-none border border-border/30 bg-foreground/80 p-6">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-primary" />
          <span className="uppercase tracking-[0.18em] text-muted">Envie uma mensagem</span>
        </div>
        <FieldGroup className="gap-5">
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="contact-name"
                  className="mb-2 block text-sm  tracking-[0.18em] text-muted-foreground"
                >
                  Nome
                </FieldLabel>
                <Input
                  {...field}
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={fieldState.invalid}
                  className="border border-border"
                  placeholder="Seu nome"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="contact-email"
                  className="mb-2 block text-sm  tracking-[0.18em] text-muted-foreground"
                >
                  E-mail
                </FieldLabel>
                <Input
                  {...field}
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={fieldState.invalid}
                  className="border border-border"
                  placeholder="voce@email.com"
                />
                <FieldDescription className="text-muted-foreground">
                  Usamos apenas para responder sua mensagem.
                </FieldDescription>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor="contact-message"
                  className="mb-2 block text-sm  tracking-[0.18em] text-muted-foreground"
                >
                  Mensagem
                </FieldLabel>
                <Textarea
                  {...field}
                  id="contact-message"
                  rows={5}
                  aria-invalid={fieldState.invalid}
                  className="border border-border"
                  placeholder="Escreva sua mensagem..."
                />
                <FieldDescription className="tabular-nums text-muted-foreground">
                  {field.value.length}/4000 caracteres
                </FieldDescription>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        {submitStatus === "success" && (
          <p className="text-sm text-emerald-400" role="status">
            Mensagem enviada com sucesso.
          </p>
        )}
        {submitStatus === "error" && (
          <p className="text-sm text-destructive" role="alert">
            Não foi possível enviar. Tente novamente em instantes.
          </p>
        )}

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="inline-flex h-auto w-full items-center justify-center rounded-none bg-gradient-to-r from-primary to-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-amber-400 disabled:opacity-60"
        >
          {form.formState.isSubmitting ? "Enviando…" : "Enviar por e-mail"}
        </Button>
      </form>
    </Card>
  )
}
