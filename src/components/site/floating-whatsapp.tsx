import { MessageCircle } from "lucide-react";
import { whatsappLink, DEFAULT_MESSAGE } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Metro Network"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full border-2 border-foreground/10 bg-whatsapp text-whatsapp-foreground shadow-float transition-transform hover:-rotate-6 hover:scale-105"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
