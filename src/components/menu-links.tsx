import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function MenuLinks() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" size="icon"><Menu className="text-primary" /></Button>} />
      <SheetContent className="p-6 bg-background">
        <nav className="flex flex-col items-center gap-8">
            <a href="#about" className="text-base max-sm:text-sm  uppercase text-muted-foreground hover:text-muted transition-colors">Sobre Mim</a>
            <a href="#expertise" className="text-base max-sm:text-sm  uppercase text-muted-foreground hover:text-muted transition-colors">Expertise</a>
            <a href="#skills" className="text-base max-sm:text-sm  uppercase text-muted-foreground hover:text-muted transition-colors">Portfólio</a>
            <a href="#contact" className="text-base max-sm:text-sm  uppercase text-muted-foreground hover:text-muted transition-colors">Contato</a>
          </nav>
        <SheetFooter>
          <Button>Chamar no WhatsApp</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
